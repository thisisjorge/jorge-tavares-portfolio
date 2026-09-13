async function testAll() {
  console.log("== Testing Lead ==");
  const leadRes = await fetch('https://jorgetavares.dev/api/labs/lead-qualification', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: "Alice",
      company: "Test Corp",
      message: "Temos um processo lento de onboarding e gostaria de usar inteligência artificial para automatizar a extração de dados de PDFs.",
      budget: "2k-5k",
      urgency: "high"
    })
  });
  console.log("HTTP:", leadRes.status);
  console.log("X-Lab-Mode:", leadRes.headers.get('x-lab-mode'));
  console.log(JSON.stringify(await leadRes.json(), null, 2));

  console.log("\n== Testing Support ==");
  const supportRes = await fetch('https://jorgetavares.dev/api/labs/support-triage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: "Bob",
      email: "bob@test.com",
      message: "Meu sistema caiu de vez, tela azul constante e erro 500 no dashboard!"
    })
  });
  console.log("HTTP:", supportRes.status);
  console.log("X-Lab-Mode:", supportRes.headers.get('x-lab-mode'));
  console.log(JSON.stringify(await supportRes.json(), null, 2));

  console.log("\n== Testing Visualizer ==");
  const visRes = await fetch('https://jorgetavares.dev/api/labs/automation-visualizer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      description: "Um fluxo que lê e-mails do Gmail, usa IA para classificar intenção, e se for urgente salva no Slack e no Notion.",
      simulateError: false
    })
  });
  console.log("HTTP:", visRes.status);
  console.log("X-Lab-Mode:", visRes.headers.get('x-lab-mode'));
  console.log(JSON.stringify(await visRes.json(), null, 2));
}

testAll().catch(console.error);
