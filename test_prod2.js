async function testAll() {
  console.log("== Testing Support ==");
  const supportRes = await fetch('https://jorgetavares.dev/api/labs/support-triage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: "Meu sistema caiu de vez, tela azul constante e erro 500 no dashboard!"
    })
  });
  console.log("HTTP:", supportRes.status);
  console.log("X-Lab-Mode:", supportRes.headers.get('x-lab-mode'));
  console.log(JSON.stringify(await supportRes.json(), null, 2));
}

testAll().catch(console.error);
