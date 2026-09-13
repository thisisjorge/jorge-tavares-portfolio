const fs = require('fs');

const leadQualV2 = {
  "name": "Portfolio — Lead Qualification v2",
  "nodes": [
    {
      "parameters": {
        "authentication": "headerAuth",
        "httpMethod": "POST",
        "path": "portfolio-lead-qualification-v2",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "node-webhook",
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [ 0, 300 ],
      "webhookId": "portfolio-lead-qualification-v2",
      "credentials": {
        "httpHeaderAuth": { "name": "Portfolio Labs Auth" }
      }
    },
    {
      "parameters": {
        "jsCode": "const body = $json.body || {};\nconst message = typeof body.message === 'string' ? body.message.trim() : '';\n$json.isValid = message.length > 0;\nreturn $json;"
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
        "responseBody": "={\n  \"error\": \"Informe a mensagem/descrição do projeto.\"\n}",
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
        "jsCode": "const body = $json.body || {};\nconst startedAt = Date.now();\n\nconst aiInput = {\n  name: typeof body.name === 'string' ? body.name.trim() : '',\n  company: typeof body.company === 'string' ? body.company.trim() : '',\n  businessType: typeof body.businessType === 'string' ? body.businessType.trim() : '',\n  budget: typeof body.budget === 'string' ? body.budget.trim() : '',\n  urgency: typeof body.urgency === 'string' ? body.urgency.trim() : '',\n  message: typeof body.message === 'string' ? body.message.trim() : ''\n};\n\nreturn {\n  ...$json,\n  startedAt: startedAt,\n  input_body: body,\n  ai_input: JSON.stringify(aiInput)\n};"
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
        "jsonBody": "={{\n  {\n    \"system_instruction\": {\n      \"parts\": [{ \"text\": \"Você é um assistente de qualificação de leads B2B. Receba as informações do lead e faça uma análise.\\n\\nO schema de saída DEVE ser um objeto JSON contendo: 'score' (numero de 0 a 100 indicando o fit do lead), 'intent' (string, a intenção principal), 'urgency' (string: 'high', 'medium', 'low', 'unknown'), 'fit' (string curta descritiva), 'summary' (string de resumo da análise), 'recommendedAction' (string com o próximo passo recomendado).\\n\\nNão inclua markdown, apenas JSON válido.\" }]\n    },\n    \"contents\": [\n      {\n        \"role\": \"user\",\n        \"parts\": [{ \"text\": String($json.ai_input || \"\") }]\n      }\n    ],\n    \"generationConfig\": {\n      \"responseMimeType\": \"application/json\",\n      \"responseSchema\": {\n        \"type\": \"OBJECT\",\n        \"properties\": {\n          \"score\": { \"type\": \"NUMBER\" },\n          \"intent\": { \"type\": \"STRING\" },\n          \"urgency\": { \"type\": \"STRING\" },\n          \"fit\": { \"type\": \"STRING\" },\n          \"summary\": { \"type\": \"STRING\" },\n          \"recommendedAction\": { \"type\": \"STRING\" }\n        },\n        \"required\": [\"score\", \"intent\", \"urgency\", \"fit\", \"summary\", \"recommendedAction\"]\n      }\n    }\n  }\n}}",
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
        "jsCode": "const prepareData = $item(\"0\").$node[\"Prepare AI Input\"].json;\nconst startedAt = prepareData.startedAt;\nconst input = prepareData.input_body || {};\n\nlet provider = \"google\";\nlet model = \"gemini-3.5-flash-lite\";\nlet prompt_version = \"lead-v2\";\nlet aiOutput = null;\nlet fallbackTriggered = false;\nlet aiSucceeded = false;\nlet result_source = \"ai\";\n\nconst geminiData = $input.first().json;\n\nif (geminiData && geminiData.candidates && geminiData.candidates.length > 0) {\n    try {\n        const textContent = geminiData.candidates[0].content.parts[0].text;\n        aiOutput = JSON.parse(textContent);\n        aiSucceeded = true;\n    } catch (e) {\n        aiOutput = null;\n        aiSucceeded = false;\n    }\n} else {\n    aiSucceeded = false;\n}\n\nlet score = 0;\nlet intent = 'unknown';\nlet outUrgency = 'unknown';\nlet fitLabel = 'A avaliar';\nlet summary = '';\nlet recommended_action = '';\n\nif (aiOutput) {\n    score = Math.max(0, Math.min(100, typeof aiOutput.score === 'number' ? aiOutput.score : 0));\n    intent = aiOutput.intent || 'Exploração de uma necessidade';\n    \n    const urg = (aiOutput.urgency || '').toLowerCase();\n    if (urg === 'high') outUrgency = 'high';\n    else if (urg === 'medium') outUrgency = 'medium';\n    else if (urg === 'low') outUrgency = 'low';\n    else outUrgency = 'unknown';\n    \n    fitLabel = aiOutput.fit || 'A avaliar';\n    summary = aiOutput.summary || '';\n    recommended_action = aiOutput.recommendedAction || '';\n} else {\n    fallbackTriggered = true;\n    result_source = \"fallback\";\n    provider = \"deterministic-fallback\";\n    model = \"regex\";\n    prompt_version = \"v1-fallback\";\n    \n    const rawMessage = input.message || '';\n    function normalize(text) { return text ? text.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase() : ''; }\n    const text = normalize(rawMessage);\n    const automation = /automa|integr|crm|workflow|processo|api|webhook/.test(text);\n    const ai = /inteligencia|\\bia\\b|\\bai\\b|classific|agente/.test(text);\n    const web = /site|web|landing|interface|aplicativo|plataforma/.test(text);\n    const fitFlag = automation || ai || web;\n\n    const budgetPoints = { 'under-2k': 3, '2k-5k': 10, '5k-15k': 18, 'over-15k': 23, undefined: 0, '': 0 };\n    const msgLen = rawMessage.length;\n    const budgetPts = budgetPoints[input.budget] || 0;\n\n    let calculatedScore = 25 + (fitFlag ? 30 : 0) + (msgLen > 100 ? 10 : 0) + (input.company ? 5 : 0) + budgetPts + (input.urgency === 'high' ? 5 : 0);\n    score = Math.max(0, Math.min(100, Math.floor(calculatedScore)));\n\n    intent = automation ? 'Automação e integração de processos' : ai ? 'Aplicação de inteligência artificial' : web ? 'Desenvolvimento de produto web' : 'Exploração de uma necessidade';\n\n    if (input.urgency === 'high' || /urgente|imediat|esta semana/.test(text)) outUrgency = 'high';\n    else if (input.urgency === 'medium') outUrgency = 'medium';\n    else if (input.urgency === 'low') outUrgency = 'low';\n    else outUrgency = 'unknown';\n\n    if (score >= 75) {\n        fitLabel = 'Alta compatibilidade';\n    } else if (fitFlag) {\n        fitLabel = 'Compatível, requer contexto';\n    } else {\n        fitLabel = 'A avaliar';\n    }\n\n    let outUrgText = outUrgency === 'high' ? 'Alta' : outUrgency === 'medium' ? 'Média' : outUrgency === 'low' ? 'Baixa' : 'A confirmar';\n    summary = `${input.company ? `A empresa ${input.company}` : 'O contato'} descreve uma necessidade de ${intent.toLowerCase()}. ${input.budget && input.budget !== 'undefined' ? 'Há uma faixa de investimento indicada.' : 'O investimento ainda precisa ser definido.'} Prazo: ${outUrgText.toLowerCase()}.`;\n    recommended_action = score >= 75 ? 'Agendar uma conversa técnica para mapear ferramentas, escopo e critérios de sucesso.' : fitFlag ? 'Solicitar detalhes sobre o processo atual, as ferramentas utilizadas e o resultado esperado.' : 'Entender o problema e confirmar se uma solução digital faz sentido antes de propor um projeto.';\n}\n\nlet classification = 'unknown';\nif (score >= 75) classification = 'high_intent';\nelse if (score >= 50) classification = 'medium_intent';\nelse classification = 'low_intent';\n\nconst latency_ms = Math.max(0, Date.now() - startedAt);\nlet outUrgText = outUrgency === 'high' ? 'Alta' : outUrgency === 'medium' ? 'Média' : outUrgency === 'low' ? 'Baixa' : 'A confirmar';\n\nconst finalResponse = {\n  score: score,\n  intent: intent,\n  urgency: outUrgText,\n  fit: fitLabel,\n  summary: summary,\n  recommendedAction: recommended_action\n};\n\nreturn {\n  input_text: JSON.stringify({ company: input.company, businessType: input.businessType, budget: input.budget, urgency: input.urgency, message: input.message }).substring(0, 2497),\n  score: score,\n  classification: classification,\n  urgency: outUrgency,\n  category: intent,\n  summary: summary,\n  recommended_action: recommended_action,\n  provider: provider,\n  model: model,\n  prompt_version: prompt_version,\n  latency_ms: latency_ms,\n  finalResponse: finalResponse\n};"
      },
      "id": "node-validate",
      "name": "Validate & Fallback",
      "type": "n8n-nodes-base.code",
      "typeVersion": 1,
      "position": [ 1000, 300 ]
    },
    {
      "parameters": {
        "operation": "insert",
        "schema": "public",
        "table": "lead_analyses",
        "columns": "input_text,score,classification,urgency,category,summary,recommended_action,provider,model,prompt_version,latency_ms",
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

fs.writeFileSync('C:\\Users\\Usuario\\.gemini\\antigravity-ide\\scratch\\jorge-tavares-portfolio\\infra\\n8n\\portfolio-lead-qualification-v2.json', JSON.stringify(leadQualV2, null, 2));
