const fs = require('fs');

function testFallback(scenario, geminiData) {
  console.log(`\n--- Fallback Scenario: ${scenario} ---`);
  
  // Mock data as if coming from Prepare AI Input
  const prepareData = {
    startedAt: Date.now() - 500, // 500ms ago
    input_body: {
      message: "Gostaria de criar um app mobile de entregas rápido."
    }
  };

  const startedAt = prepareData.startedAt;
  const input = prepareData.input_body || {};

  let provider = "google";
  let model = "gemini-3.5-flash-lite";
  let prompt_version = "support-v2";
  let aiOutput = null;

  // Read Gemini API output directly from the input to this node
  if (geminiData && geminiData.candidates && geminiData.candidates.length > 0) {
      try {
          const textContent = geminiData.candidates[0].content.parts[0].text;
          aiOutput = JSON.parse(textContent);
      } catch (e) {
          aiOutput = null;
      }
  }

  let category = 'Dúvida geral';
  let priority = 'unknown';
  let sentiment = 'Neutro';
  let department = 'Atendimento';
  let summary = '';
  let recommended_action = '';
  let needsHuman = false;
  let confidence = 0;

  if (aiOutput) {
      category = aiOutput.category || 'Dúvida geral';
      
      const prio = (aiOutput.priority || '').toLowerCase();
      if (prio === 'critical') priority = 'critical';
      else if (prio === 'high') priority = 'high';
      else if (prio === 'medium') priority = 'medium';
      else if (prio === 'low') priority = 'low';
      else priority = 'unknown';
      
      sentiment = aiOutput.sentiment || 'Neutro';
      department = aiOutput.department || 'Atendimento';
      summary = aiOutput.summary || '';
      recommended_action = aiOutput.recommendedAction || '';
      needsHuman = !!aiOutput.needsHuman;
      confidence = typeof aiOutput.confidence === 'number' ? aiOutput.confidence : 0.8;
  } else {
      provider = "deterministic-fallback";
      model = "regex";
      prompt_version = "v1-fallback";
      
      const rawMessage = input.message || '';
      function normalize(text) { return text ? text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() : ''; }
      const text = normalize(rawMessage);
      const isBug = /erro|bug|falha|n[aã]o funciona|quebrad/.test(text);
      const isAccount = /senha|acesso|conta|login|entrar/.test(text);
      const isBilling = /cart[aã]o|pagamento|fatura|boleto|cancelar/.test(text);

      if (isBug) {
          category = 'Problema Técnico';
          department = 'Engenharia';
          priority = 'high';
          summary = 'Usuário relata problema técnico ou erro no sistema.';
          recommended_action = 'Solicitar logs ou passos para reproduzir o erro.';
          needsHuman = true;
          confidence = 0.7;
      } else if (isAccount) {
          category = 'Acesso e Conta';
          department = 'Suporte N1';
          priority = 'medium';
          summary = 'Usuário está com problemas de acesso à conta.';
          recommended_action = 'Enviar link de recuperação de senha ou confirmar e-mail.';
          needsHuman = false;
          confidence = 0.8;
      } else if (isBilling) {
          category = 'Financeiro';
          department = 'Financeiro';
          priority = 'high';
          summary = 'Dúvida ou problema relacionado a pagamento e fatura.';
          recommended_action = 'Verificar status da assinatura no painel financeiro.';
          needsHuman = true;
          confidence = 0.9;
      } else {
          category = 'Dúvida Geral';
          department = 'Atendimento';
          priority = 'low';
          summary = 'Mensagem de contato genérica ou não classificada.';
          recommended_action = 'Ler a mensagem e direcionar ao time responsável.';
          needsHuman = true;
          confidence = 0.5;
      }

      if (/raiva|absurdo|cancelar|devolver|processar|procon/.test(text)) {
          sentiment = 'Negativo / Irritado';
          priority = priority === 'unknown' || priority === 'low' ? 'medium' : priority;
      } else if (/obrigad|excelente|parab[eé]ns|ajudou|feliz/.test(text)) {
          sentiment = 'Positivo';
          priority = 'low';
          needsHuman = false;
      }
  }

  const latency_ms = Math.max(0, Date.now() - startedAt);

  const finalResponse = {
    category: category,
    priority: priority,
    sentiment: sentiment,
    department: department,
    summary: summary,
    recommendedAction: recommended_action
  };

  const out = {
    input_text: JSON.stringify({ message: input.message }).substring(0, 2497),
    category: category,
    priority: priority,
    sentiment: sentiment,
    department: department,
    summary: summary,
    recommended_action: recommended_action,
    needs_human: needsHuman,
    confidence: confidence,
    provider: provider,
    model: model,
    prompt_version: prompt_version,
    latency_ms: latency_ms,
    finalResponse: finalResponse
  };
  
  console.log("Passed fallback", out.provider);
}

testFallback("Mock", null);
