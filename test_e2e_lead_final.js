const fs = require('fs');

async function testLeadV2() {
  const secret = 'a7ed790403539dcbbb18ddd866932db8d145810d96a889fd173f9d987c0f6f8b';
  const url = 'https://n8n.jorgetavares.dev/webhook/portfolio-lead-qualification-v2';

  console.log('==================================================');
  console.log('L1 — NORMAL COMPLETO');
  console.log('==================================================');
  let res1 = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
    body: JSON.stringify({
      name: "Juliana",
      company: "Clínica Lapidar Estética",
      businessType: "Clínica de estética",
      message: "A clínica recebe muitos contatos pelo WhatsApp e tem dificuldade para responder, organizar e qualificar os interessados rapidamente.",
      budget: "R$ 3.000 - R$ 5.000",
      urgency: "30 dias"
    })
  });
  let text1 = await res1.text();
  console.log(`HTTP ${res1.status}`);
  console.log(`Content-Type: ${res1.headers.get('content-type')}`);
  try {
    const json1 = JSON.parse(text1);
    console.log('Parsed JSON:', JSON.stringify(json1, null, 2));
    if (typeof json1 === 'string') console.log('DOUBLE ENCODED!');
  } catch(e) {
    console.log('Response body:', text1);
  }

  console.log('\n==================================================');
  console.log('L2 — INPUT MÍNIMO');
  console.log('==================================================');
  let res2 = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
    body: JSON.stringify({
      message: "Preciso automatizar os leads que chegam pelo WhatsApp."
    })
  });
  console.log(`HTTP ${res2.status}`);
  console.log('Parsed JSON:', await res2.json().catch(e=>'invalid json'));

  console.log('\n==================================================');
  console.log('L3 — EMPTY');
  console.log('==================================================');
  let res3 = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
    body: JSON.stringify({
      message: ""
    })
  });
  console.log(`HTTP ${res3.status}`);
  console.log('Body:', await res3.text());

  console.log('\n==================================================');
  console.log('L4 — WHITESPACE');
  console.log('==================================================');
  let res4 = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
    body: JSON.stringify({
      message: "   "
    })
  });
  console.log(`HTTP ${res4.status}`);
  console.log('Body:', await res4.text());

  console.log('\n==================================================');
  console.log('L5 — TIPOS INVÁLIDOS');
  console.log('==================================================');
  let res5 = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
    body: JSON.stringify({
      message: { text: "Should be a string" }
    })
  });
  console.log(`HTTP ${res5.status}`);
  console.log('Body:', await res5.text());
}

testLeadV2().catch(console.error);
