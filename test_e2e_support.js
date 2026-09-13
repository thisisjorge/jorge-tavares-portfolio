const fs = require('fs');

async function testSupportV2() {
  const secret = 'a7ed790403539dcbbb18ddd866932db8d145810d96a889fd173f9d987c0f6f8b';
  const url = 'https://n8n.jorgetavares.dev/webhook/portfolio-support-triage-v2';

  async function call(name, payload) {
    console.log(`\n==================================================`);
    console.log(name);
    console.log(`==================================================`);
    let res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
      body: JSON.stringify(payload)
    });
    let text = await res.text();
    console.log(`HTTP ${res.status}`);
    console.log(`Content-Type: ${res.headers.get('content-type')}`);
    try {
      const json = JSON.parse(text);
      console.log('Parsed JSON:', JSON.stringify(json, null, 2));
      if (typeof json === 'string') console.log('DOUBLE ENCODED!');
    } catch(e) {
      console.log('Response body:', text);
    }
  }

  await call('S1 — NORMAL / INCIDENTE RELEVANTE', {
    message: "Não consigo acessar minha conta desde hoje de manhã. Já redefini a senha duas vezes e continuo recebendo erro. Preciso acessar o sistema ainda hoje para concluir um atendimento."
  });

  await call('S2 — TEXTO MÍNIMO', {
    message: "Não consigo entrar."
  });

  await call('S3 — EMPTY', {
    message: ""
  });

  await call('S4 — WHITESPACE', {
    message: "   "
  });

  await call('S5 — INVALID TYPE', {
    message: { text: "erro" }
  });

  await call('S7 — CASO SEMÂNTICO A (Cancellation)', {
    message: "Quero cancelar minha assinatura no fim do mês. Não tenho nenhum problema técnico, só não vou continuar usando o serviço."
  });

  await call('S7 — CASO SEMÂNTICO B (Billing)', {
    message: "Fui cobrado duas vezes na mesma fatura e preciso conferir o pagamento."
  });

  await call('S7 — CASO SEMÂNTICO C (System Outage)', {
    message: "O sistema está fora do ar para toda a equipe e ninguém consegue atender os clientes."
  });

}

testSupportV2().catch(console.error);
