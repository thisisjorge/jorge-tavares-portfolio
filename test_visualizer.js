const secret = "a7ed790403539dcbbb18ddd866932db8d145810d96a889fd173f9d987c0f6f8b";

async function testN8n() {
  console.log("\n== N8N Visualizer V2 ==");
  const visRes = await fetch('https://n8n.jorgetavares.dev/webhook/portfolio-automation-visualizer-v2', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-lab-secret': secret },
    body: JSON.stringify({
      description: "Um fluxo que lê e-mails do Gmail, usa IA para classificar intenção, e se for urgente salva no Slack e no Notion.",
      simulateError: false
    })
  });
  console.log("HTTP:", visRes.status);
  console.log(JSON.stringify(await visRes.json(), null, 2));
}

testN8n().catch(console.error);
