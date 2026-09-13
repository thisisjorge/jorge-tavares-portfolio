const fs = require('fs');

const autoV2 = {
  "name": "Portfolio — Automation Visualizer v2",
  "nodes": [
    {
      "parameters": {
        "authentication": "headerAuth",
        "httpMethod": "POST",
        "path": "portfolio-automation-visualizer-v2",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "node-webhook",
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [ 0, 300 ],
      "webhookId": "portfolio-automation-visualizer-v2",
      "credentials": {
        "httpHeaderAuth": { "name": "Portfolio Labs Auth" }
      }
    },
    {
      "parameters": {
        "jsCode": "const body = $json.body || {};\nconst desc = typeof body.description === 'string' ? body.description.trim() : '';\n$json.isValid = desc.length > 0;\nreturn $json;"
      },
      "id": "node-validate-input",
      "name": "Validate Input",
      "type": "n8n-nodes-base.code",
      "typeVersion": 1,
      "position": [ 200, 300 ]
    },
    {
      "parameters": {
        "conditions": {
          "string": [
            {
              "value1": "={{ $json.isValid ? 'true' : 'false' }}",
              "operation": "equal",
              "value2": "true"
            }
          ]
        }
      },
      "id": "node-if",
      "name": "Check Valid Input",
      "type": "n8n-nodes-base.if",
      "typeVersion": 1,
      "position": [ 400, 300 ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={\n  \"error\": \"Informe uma descrição do fluxo.\"\n}",
        "options": {
          "responseCode": 400
        }
      },
      "id": "node-bad-request",
      "name": "Webhook Response (400)",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1,
      "position": [ 600, 100 ]
    },
    {
      "parameters": {
        "jsCode": "const body = $json.body || {};\nconst startedAt = Date.now();\nconst desc = body.description.trim();\n\nconst aiInput = {\n  description: desc,\n  simulateError: body.simulateError === true\n};\n\nreturn {\n  ...$json,\n  startedAt: startedAt,\n  input_body: body,\n  ai_input: JSON.stringify(aiInput)\n};"
      },
      "id": "node-prepare",
      "name": "Prepare AI Input",
      "type": "n8n-nodes-base.code",
      "typeVersion": 1,
      "position": [ 600, 300 ]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpHeaderAuth",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{\n  {\n    \"system_instruction\": {\n      \"parts\": [{ \"text\": \"Você é um engenheiro de automação. Receba uma descrição de fluxo e crie um pipeline lógico passo a passo de no máximo 6 etapas.\\n\\nO schema de saída DEVE ser um objeto contendo a propriedade 'steps', que é array onde cada objeto possui: 'id' (string), 'type' (string, escolha entre: webhook, transform, ai, database, response, action), 'title' (string curta) e 'description' (string).\\n\\nNão inclua markdown, apenas JSON válido.\" }]\n    },\n    \"contents\": [\n      {\n        \"role\": \"user\",\n        \"parts\": [{ \"text\": String($json.ai_input || \"\") }]\n      }\n    ],\n    \"generationConfig\": {\n      \"responseMimeType\": \"application/json\",\n      \"responseSchema\": {\n        \"type\": \"OBJECT\",\n        \"properties\": {\n          \"steps\": {\n            \"type\": \"ARRAY\",\n            \"items\": {\n              \"type\": \"OBJECT\",\n              \"properties\": {\n                \"id\": { \"type\": \"STRING\" },\n                \"type\": { \"type\": \"STRING\" },\n                \"title\": { \"type\": \"STRING\" },\n                \"description\": { \"type\": \"STRING\" }\n              },\n              \"required\": [\"id\", \"type\", \"title\", \"description\"]\n            }\n          }\n        },\n        \"required\": [\"steps\"]\n      }\n    }\n  }\n}}",
        "options": {
          "timeout": 8000
        }
      },
      "id": "node-gemini",
      "name": "Gemini API",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.1,
      "position": [ 800, 300 ],
      "credentials": {
        "httpHeaderAuth": { "name": "Gemini API Auth" }
      },
      "onError": "continueErrorOutput"
    },
    {
      "parameters": {
        "jsCode": "const prepareData = $item(\"0\").$node[\"Prepare AI Input\"].json;\nconst startedAt = prepareData.startedAt;\nconst input = prepareData.input_body || {};\n\nconst ai_provider = \"google\";\nconst model = \"gemini-3.5-flash-lite\";\nlet prompt_version = \"visualizer-v2\";\nlet aiOutput = null;\nlet fallbackTriggered = false;\nlet aiSucceeded = false;\nlet result_source = \"ai\";\n\n// Read Gemini API output directly from the input to this node\nconst geminiData = $input.first().json;\n\nif (geminiData && geminiData.candidates && geminiData.candidates.length > 0) {\n    try {\n        const textContent = geminiData.candidates[0].content.parts[0].text;\n        aiOutput = JSON.parse(textContent);\n        aiSucceeded = true;\n    } catch (e) {\n        aiOutput = null;\n        aiSucceeded = false;\n    }\n} else {\n    aiSucceeded = false;\n}\n\nlet steps = [];\nif (aiOutput && Array.isArray(aiOutput.steps)) {\n    steps = aiOutput.steps;\n} else {\n    fallbackTriggered = true;\n    result_source = \"fallback\";\n    prompt_version = \"v1-fallback\";\n    steps = [\n      { id: '1', type: 'webhook', title: 'Webhook', description: 'Gatilho inicial' },\n      { id: '2', type: 'transform', title: 'Validate', description: 'Validação' },\n      { id: '3', type: 'transform', title: 'Transform', description: 'Mapeamento' },\n      { id: '4', type: 'ai', title: 'AI', description: 'Processamento' },\n      { id: '5', type: 'database', title: 'Database', description: 'Gravação' },\n      { id: '6', type: 'response', title: 'Response', description: 'Resposta HTTP' }\n    ];\n}\n\nconst isSimulatingError = !!input.simulateError;\nif (isSimulatingError) {\n    fallbackTriggered = true;\n    result_source = \"fallback\";\n}\n\nconst completedSteps = isSimulatingError ? steps.slice(0, Math.max(1, Math.floor(steps.length / 2))).map(s => s.title) : steps.map(s => s.title);\nconst failedStep = isSimulatingError ? (steps[Math.floor(steps.length / 2)] ? steps[Math.floor(steps.length / 2)].title : steps[steps.length - 1].title) : null;\n\nconst latency_ms = Math.max(0, Date.now() - startedAt);\n\n// Use random hex string fallback since crypto.randomUUID is not available in n8n sandbox\nfunction generateId() { return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15); }\n\nconst finalResponse = {\n  executionId: input.request_id || generateId(),\n  mode: \"live\",\n  status: isSimulatingError ? \"error\" : \"success\",\n  simulated: isSimulatingError,\n  fallback: fallbackTriggered && !isSimulatingError,\n  aiSucceeded: aiSucceeded,\n  completedSteps: completedSteps,\n  failedStep: failedStep,\n  steps: steps\n};\n\nreturn {\n  workflow_name: \"Portfolio — Automation Visualizer v2\",\n  workflow_version: prompt_version,\n  external_run_id: input.request_id || '',\n  status: \"success\", // workflow concluído com sucesso, mesmo que via fallback\n  duration_ms: latency_ms,\n  metadata: {\n    ai_provider: ai_provider,\n    model: model,\n    result_source: result_source,\n    aiSucceeded: aiSucceeded,\n    fallbackTriggered: fallbackTriggered,\n    simulateError: isSimulatingError,\n    input_description: (input.description || '').substring(0, 1000),\n    generated_steps_count: steps.length,\n    latency_ms: latency_ms\n  },\n  finalResponse: finalResponse\n};"
      },
      "id": "node-validate-fallback",
      "name": "Validate & Fallback",
      "type": "n8n-nodes-base.code",
      "typeVersion": 1,
      "position": [ 1000, 300 ]
    },
    {
      "parameters": {
        "operation": "insert",
        "schema": "public",
        "table": "automation_runs",
        "columns": "workflow_name,workflow_version,external_run_id,status,duration_ms,metadata",
        "options": {}
      },
      "id": "node-supabase",
      "name": "Supabase Insert",
      "type": "n8n-nodes-base.postgres",
      "typeVersion": 1,
      "position": [ 1200, 300 ],
      "credentials": {
        "postgres": { "name": "Supabase" }
      }
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ JSON.stringify($node[\"Validate & Fallback\"].json.finalResponse) }}",
        "options": {
          "responseCode": 200
        }
      },
      "id": "node-response",
      "name": "Webhook Response",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1,
      "position": [ 1400, 300 ]
    }
  ],
  "connections": {
    "Webhook": {
      "main": [ [ { "node": "Validate Input", "type": "main", "index": 0 } ] ]
    },
    "Validate Input": {
      "main": [ [ { "node": "Check Valid Input", "type": "main", "index": 0 } ] ]
    },
    "Check Valid Input": {
      "main": [
        [ { "node": "Prepare AI Input", "type": "main", "index": 0 } ],
        [ { "node": "Webhook Response (400)", "type": "main", "index": 0 } ]
      ]
    },
    "Prepare AI Input": {
      "main": [ [ { "node": "Gemini API", "type": "main", "index": 0 } ] ]
    },
    "Gemini API": {
      "main": [
        [ { "node": "Validate & Fallback", "type": "main", "index": 0 } ],
        [ { "node": "Validate & Fallback", "type": "main", "index": 0 } ]
      ]
    },
    "Validate & Fallback": {
      "main": [ [ { "node": "Supabase Insert", "type": "main", "index": 0 } ] ]
    },
    "Supabase Insert": {
      "main": [ [ { "node": "Webhook Response", "type": "main", "index": 0 } ] ]
    }
  },
  "active": false,
  "settings": {}
};

fs.writeFileSync('C:\\Users\\Usuario\\.gemini\\antigravity-ide\\scratch\\jorge-tavares-portfolio\\infra\\n8n\\portfolio-automation-visualizer-v2.json', JSON.stringify(autoV2, null, 2));
