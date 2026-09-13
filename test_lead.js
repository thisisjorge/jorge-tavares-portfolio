const data = {
  name: "Alice",
  company: "Test Corp",
  message: "Temos um processo lento de onboarding e gostaria de usar inteligência artificial para automatizar a extração de dados de PDFs.",
  budget: "2k-5k",
  urgency: "high"
};

fetch('http://localhost:3000/api/labs/lead-qualification', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(data)
})
.then(res => res.json())
.then(data => console.log(JSON.stringify(data, null, 2)))
.catch(err => console.error(err));
