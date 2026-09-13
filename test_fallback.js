const fs = require('fs');

function testFallback(scenario, geminiData) {
  console.log(`\n--- Fallback Scenario: ${scenario} ---`);
  
  // Mock data as if coming from Prepare AI Input
  const prepareData = {
    startedAt: Date.now() - 500, // 500ms ago
    input_body: {
      name: "João",
      company: "Tech LTDA",
      businessType: "Software",
      budget: "2k-5k",
      urgency: "high",
      message: "Gostaria de criar um app mobile de entregas rápido."
    }
  };

  const startedAt = prepareData.startedAt;
  const input = prepareData.input_body || {};

  let provider = "google";
  let model = "gemini-3.5-flash-lite";
  let prompt_version = "lead-v2";
  let aiOutput = null;

  if (geminiData && geminiData.candidates && geminiData.candidates.length > 0) {
      try {
          const textContent = geminiData.candidates[0].content.parts[0].text;
          aiOutput = JSON.parse(textContent);
      } catch (e) {
          aiOutput = null;
      }
  }

  let score = 0;
  let intent = 'unknown';
  let outUrgency = 'unknown';
  let fitLabel = 'A avaliar';
  let summary = '';
  let recommended_action = '';

  if (aiOutput) {
      score = Math.max(0, Math.min(100, typeof aiOutput.score === 'number' ? aiOutput.score : 0));
      intent = aiOutput.intent || 'Exploração de uma necessidade';
      
      const urg = (aiOutput.urgency || '').toLowerCase();
      if (urg === 'high') outUrgency = 'high';
      else if (urg === 'medium') outUrgency = 'medium';
      else if (urg === 'low') outUrgency = 'low';
      else outUrgency = 'unknown';
      
      fitLabel = aiOutput.fit || 'A avaliar';
      summary = aiOutput.summary || '';
      recommended_action = aiOutput.recommendedAction || '';
  } else {
      provider = "deterministic-fallback";
      model = "regex";
      prompt_version = "v1-fallback";
      
      const rawMessage = input.message || '';
      function normalize(text) { return text ? text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() : ''; }
      const text = normalize(rawMessage);
      const automation = /automa|integr|crm|workflow|processo|api|webhook/.test(text);
      const ai = /inteligencia|\bia\b|\bai\b|classific|agente/.test(text);
      const web = /site|web|landing|interface|aplicativo|plataforma|app/.test(text);
      const fitFlag = automation || ai || web;

      const budgetPoints = { 'under-2k': 3, '2k-5k': 10, '5k-15k': 18, 'over-15k': 23, undefined: 0, '': 0 };
      const msgLen = rawMessage.length;
      const budgetPts = budgetPoints[input.budget] || 0;

      let calculatedScore = 25 + (fitFlag ? 30 : 0) + (msgLen > 100 ? 10 : 0) + (input.company ? 5 : 0) + budgetPts + (input.urgency === 'high' ? 5 : 0);
      score = Math.max(0, Math.min(100, Math.floor(calculatedScore)));

      intent = automation ? 'Automação e integração de processos' : ai ? 'Aplicação de inteligência artificial' : web ? 'Desenvolvimento de produto web' : 'Exploração de uma necessidade';

      if (input.urgency === 'high' || /urgente|imediat|esta semana/.test(text)) outUrgency = 'high';
      else if (input.urgency === 'medium') outUrgency = 'medium';
      else if (input.urgency === 'low') outUrgency = 'low';
      else outUrgency = 'unknown';

      if (score >= 75) {
          fitLabel = 'Alta compatibilidade';
      } else if (fitFlag) {
          fitLabel = 'Compatível, requer contexto';
      } else {
          fitLabel = 'A avaliar';
      }

      let outUrgText = outUrgency === 'high' ? 'Alta' : outUrgency === 'medium' ? 'Média' : outUrgency === 'low' ? 'Baixa' : 'A confirmar';
      summary = `${input.company ? `A empresa ${input.company}` : 'O contato'} descreve uma necessidade de ${intent.toLowerCase()}. ${input.budget && input.budget !== 'undefined' ? 'Há uma faixa de investimento indicada.' : 'O investimento ainda precisa ser definido.'} Prazo: ${outUrgText.toLowerCase()}.`;
      recommended_action = score >= 75 ? 'Agendar uma conversa técnica para mapear ferramentas, escopo e critérios de sucesso.' : fitFlag ? 'Solicitar detalhes sobre o processo atual, as ferramentas utilizadas e o resultado esperado.' : 'Entender o problema e confirmar se uma solução digital faz sentido antes de propor um projeto.';
  }

  let classification = 'unknown';
  if (score >= 75) classification = 'high_intent';
  else if (score >= 50) classification = 'medium_intent';
  else classification = 'low_intent';

  const latency_ms = Math.max(0, Date.now() - startedAt);
  let outUrgText = outUrgency === 'high' ? 'Alta' : outUrgency === 'medium' ? 'Média' : outUrgency === 'low' ? 'Baixa' : 'A confirmar';

  const finalResponse = {
    score: score,
    intent: intent,
    urgency: outUrgText,
    fit: fitLabel,
    summary: summary,
    recommendedAction: recommended_action
  };

  const output = {
    input_text: JSON.stringify({ company: input.company, businessType: input.businessType, budget: input.budget, urgency: input.urgency, message: input.message }).substring(0, 2497),
    score: score,
    classification: classification,
    urgency: outUrgency,
    category: intent,
    summary: summary,
    recommended_action: recommended_action,
    provider: provider,
    model: model,
    prompt_version: prompt_version,
    latency_ms: latency_ms,
    finalResponse: finalResponse
  };

  console.log("provider:", provider);
  console.log("model:", model);
  console.log("score:", score);
  console.log("businessType saved:", output.input_text.includes("Software"));
}

testFallback("HTTP Error / Empty Input", null);
testFallback("Missing candidates", { });
testFallback("Missing parts/text", { candidates: [ { content: {} } ] });
testFallback("Invalid JSON string", { candidates: [ { content: { parts: [{text: "Hello I am an AI..."}] } } ] });
testFallback("Valid JSON but incomplete", { candidates: [ { content: { parts: [{text: "{\"score\": 90}"}] } } ] });
