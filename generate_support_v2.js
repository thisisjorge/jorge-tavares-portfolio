const fs = require('fs');

const supportV2 = {
  "name": "Portfolio — Support Triage v2",
  "nodes": [
    {
      "parameters": {
        "authentication": "headerAuth",
        "httpMethod": "POST",
        "path": "portfolio-support-triage-v2",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "node-webhook",
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [ 0, 300 ],
      "webhookId": "portfolio-support-triage-v2",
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
        "responseBody": "={\n  \"error\": \"A mensagem de suporte é obrigatória.\"\n}",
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
        "jsCode": "const body = $json.body || {};\nconst startedAt = Date.now();\n\nconst aiInput = {\n  message: typeof body.message === 'string' ? body.message.trim() : ''\n};\n\nreturn {\n  ...$json,\n  startedAt: startedAt,\n  input_body: body,\n  ai_input: JSON.stringify(aiInput)\n};"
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
        "jsonBody": "={{\n  {\n    \"system_instruction\": {\n      \"parts\": [{ \"text\": \"Você é um classificador de tickets de suporte.\\n\\nClassifique o ticket com base apenas no texto fornecido.\\n\\nDetermine:\\n- categoria;\\n- prioridade;\\n- sentimento;\\n- departamento;\\n- necessidade de atendimento humano;\\n- confiança;\\n- resumo;\\n- próxima ação.\\n\\nNão invente fatos.\\nNão execute ações.\\nRetorne somente JSON válido conforme schema.\" }]\n    },\n    \"contents\": [\n      {\n        \"role\": \"user\",\n        \"parts\": [{ \"text\": String($json.ai_input || \"\") }]\n      }\n    ],\n    \"generationConfig\": {\n      \"responseMimeType\": \"application/json\",\n      \"responseSchema\": {\n        \"type\": \"OBJECT\",\n        \"properties\": {\n          \"category\": { \"type\": \"STRING\" },\n          \"priority\": { \"type\": \"STRING\", \"enum\": [\"critical\", \"high\", \"medium\", \"low\", \"unknown\"] },\n          \"sentiment\": { \"type\": \"STRING\" },\n          \"department\": { \"type\": \"STRING\" },\n          \"summary\": { \"type\": \"STRING\" },\n          \"recommendedAction\": { \"type\": \"STRING\" },\n          \"needsHuman\": { \"type\": \"BOOLEAN\" },\n          \"confidence\": { \"type\": \"NUMBER\" }\n        },\n        \"required\": [\"category\", \"priority\", \"sentiment\", \"department\", \"summary\", \"recommendedAction\", \"needsHuman\", \"confidence\"]\n      }\n    }\n  }\n}}",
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
        "jsCode": "const prepareData = $item(\"0\").$node[\"Prepare AI Input\"].json;\nconst startedAt = prepareData.startedAt;\nconst input = prepareData.input_body || {};\n\nlet provider = \"google\";\nlet model = \"gemini-3.5-flash-lite\";\nlet prompt_version = \"support-v2\";\nlet aiOutput = null;\n\nconst geminiData = $input.first().json;\n\nif (geminiData && geminiData.candidates && geminiData.candidates.length > 0) {\n    try {\n        const textContent = geminiData.candidates[0].content.parts[0].text;\n        aiOutput = JSON.parse(textContent);\n    } catch (e) {\n        aiOutput = null;\n    }\n}\n\nlet category = 'Dúvida geral';\nlet priority = 'unknown';\nlet sentiment = 'Neutro';\nlet department = 'Atendimento';\nlet summary = '';\nlet recommended_action = '';\nlet needsHuman = false;\nlet confidence = 0;\n\nif (aiOutput) {\n    category = aiOutput.category || 'Dúvida geral';\n    \n    const prio = (aiOutput.priority || '').toLowerCase();\n    if (prio === 'critical') priority = 'critical';\n    else if (prio === 'high') priority = 'high';\n    else if (prio === 'medium') priority = 'medium';\n    else if (prio === 'low') priority = 'low';\n    else priority = 'unknown';\n    \n    sentiment = aiOutput.sentiment || 'Neutro';\n    department = aiOutput.department || 'Atendimento';\n    summary = aiOutput.summary || '';\n    recommended_action = aiOutput.recommendedAction || '';\n    needsHuman = !!aiOutput.needsHuman;\n    confidence = typeof aiOutput.confidence === 'number' ? aiOutput.confidence : 0.8;\n} else {\n    provider = \"deterministic-fallback\";\n    model = \"regex\";\n    prompt_version = \"v1-fallback\";\n    \n    const rawMessage = input.message || '';\n    function normalize(text) { return text ? text.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase() : ''; }\n    const text = normalize(rawMessage);\n    const isBug = /erro|bug|falha|n[aã]o funciona|quebrad/.test(text);\n    const isAccount = /senha|acesso|conta|login|entrar/.test(text);\n    const isBilling = /cart[aã]o|pagamento|fatura|boleto|cancelar/.test(text);\n\n    if (isBug) {\n        category = 'Problema Técnico';\n        department = 'Engenharia';\n        priority = 'high';\n        summary = 'Usuário relata problema técnico ou erro no sistema.';\n        recommended_action = 'Solicitar logs ou passos para reproduzir o erro.';\n        needsHuman = true;\n        confidence = 0.7;\n    } else if (isAccount) {\n        category = 'Acesso e Conta';\n        department = 'Suporte N1';\n        priority = 'medium';\n        summary = 'Usuário está com problemas de acesso à conta.';\n        recommended_action = 'Enviar link de recuperação de senha ou confirmar e-mail.';\n        needsHuman = false;\n        confidence = 0.8;\n    } else if (isBilling) {\n        category = 'Financeiro';\n        department = 'Financeiro';\n        priority = 'high';\n        summary = 'Dúvida ou problema relacionado a pagamento e fatura.';\n        recommended_action = 'Verificar status da assinatura no painel financeiro.';\n        needsHuman = true;\n        confidence = 0.9;\n    } else {\n        category = 'Dúvida Geral';\n        department = 'Atendimento';\n        priority = 'low';\n        summary = 'Mensagem de contato genérica ou não classificada.';\n        recommended_action = 'Ler a mensagem e direcionar ao time responsável.';\n        needsHuman = true;\n        confidence = 0.5;\n    }\n\n    if (/raiva|absurdo|cancelar|devolver|processar|procon/.test(text)) {\n        sentiment = 'Negativo / Irritado';\n        priority = priority === 'unknown' || priority === 'low' ? 'medium' : priority;\n    } else if (/obrigad|excelente|parab[eé]ns|ajudou|feliz/.test(text)) {\n        sentiment = 'Positivo';\n        priority = 'low';\n        needsHuman = false;\n    }\n}\n\nconst latency_ms = Math.max(0, Date.now() - startedAt);\n\nconst finalResponse = {\n  category: category,\n  priority: priority,\n  sentiment: sentiment,\n  department: department,\n  summary: summary,\n  recommendedAction: recommended_action\n};\n\n  const out = {\n    input_text: JSON.stringify({ message: input.message }).substring(0, 2497),\n    category: category,\n    priority: priority,\n    sentiment: sentiment,\n    department: department,\n    summary: summary,\n    suggested_action: recommended_action,\n    needs_human: needsHuman,\n    confidence: confidence,\n    provider: provider,\n    model: model,\n    prompt_version: prompt_version,\n    latency_ms: latency_ms,\n    finalResponse: finalResponse\n  };\n  return out;"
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
        "table": "support_triage",
        "columns": "input_text,category,priority,summary,suggested_action,needs_human,confidence,latency_ms",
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

fs.writeFileSync('C:\\Users\\Usuario\\.gemini\\antigravity-ide\\scratch\\jorge-tavares-portfolio\\infra\\n8n\\portfolio-support-triage-v2.json', JSON.stringify(supportV2, null, 2));
