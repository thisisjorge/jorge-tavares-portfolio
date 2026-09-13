const secret = "a7ed790403539dcbbb18ddd866932db8d145810d96a889fd173f9d987c0f6f8b";
const url = "https://n8n.jorgetavares.dev/webhook/portfolio-lead-qualification-v2";

async function runTest(name, body) {
  console.log(`\n==================================================`);
  console.log(`TEST: ${name}`);
  console.log(`==================================================`);
  
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
      body: JSON.stringify(body)
    });
    
    const status = res.status;
    const contentType = res.headers.get('content-type');
    let data = null;
    let raw = await res.text();
    let bodyType = 'string';
    let doubleEncoded = false;

    try {
      data = JSON.parse(raw);
      bodyType = 'object';
      
      if (typeof data === 'string') {
        doubleEncoded = true;
        try { data = JSON.parse(data); bodyType = 'object (double encoded)'; } catch(e) {}
      }
    } catch (e) {
      data = raw;
    }
    
    console.log(`HTTP Status: ${status}`);
    console.log(`Content-Type: ${contentType}`);
    console.log(`Body Type: ${bodyType}`);
    console.log(`Double Encoded: ${doubleEncoded}`);
    console.log(`Duration: ${Date.now() - start}ms`);
    console.log(`Response:`, JSON.stringify(data, null, 2));
    return { status, data };
  } catch (err) {
    console.error(`Error:`, err.message);
    return { status: 0, data: err.message };
  }
}

async function main() {
  await runTest("TEST L1 - NORMAL", {
    name: "Juliana",
    company: "Clinica Lapidar Estética",
    message: "A clínica recebe muitos contatos no WhatsApp e tem dificuldade de responder e qualificar todos rapidamente.",
    budget: "R$ 3.000 - R$ 5.000",
    urgency: "high",
    simulateError: false
  });

  await runTest("TEST L2 - FALLBACK", {
    name: "Carlos",
    company: "Dev House",
    message: "Precisamos de um CRM integrado com inteligência artificial para nosso processo de vendas B2B.",
    budget: "2k-5k",
    simulateError: true
  });
  
  await runTest("TEST L3 - REQUIRED FIELD EMPTY", {
    name: "Alice",
    message: "",
    simulateError: false
  });
  
  await runTest("TEST L4 - WHITESPACE", {
    name: "Bob",
    message: "   ",
    simulateError: false
  });
  
  await runTest("TEST L5 - OPCIONAIS AUSENTES", {
    message: "Tenho uma urgência enorme em automatizar a conciliação bancária da minha empresa. Demoramos dias para fechar o mês.",
  });
}

main().catch(console.error);
