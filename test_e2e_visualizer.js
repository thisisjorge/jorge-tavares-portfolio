const secret = "a7ed790403539dcbbb18ddd866932db8d145810d96a889fd173f9d987c0f6f8b";
const url = "https://n8n.jorgetavares.dev/webhook/portfolio-automation-visualizer-v2";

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
      
      // Check for double encoding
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
  await runTest("TEST A - NORMAL", {
    description: "Um fluxo que lê e-mails do Gmail, usa IA para classificar intenção, e se for urgente envia para Slack e salva no Notion.",
    simulateError: false
  });

  await runTest("TEST B - FALLBACK", {
    description: "Receber um lead de formulário, verificar orçamento e enviar os melhores leads para o CRM.",
    simulateError: true
  });
  
  await runTest("TEST C1 - VAZIO", {
    description: "",
    simulateError: false
  });
  
  await runTest("TEST C2 - ESPAÇOS", {
    description: "   ",
    simulateError: false
  });
}

main().catch(console.error);
