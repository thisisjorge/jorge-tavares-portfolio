const fs = require('fs');
const path = require('path');

const files = [
  'infra/n8n/portfolio-lead-qualification-v2.json',
  'infra/n8n/portfolio-support-triage-v2.json',
  'infra/n8n/portfolio-automation-visualizer-v2.json'
];

for (const file of files) {
  const p = path.resolve(__dirname, file);
  if (!fs.existsSync(p)) continue;
  
  let content = fs.readFileSync(p, 'utf8');
  
  // Replace all occurrences of gemini-1.5-flash with gemini-3.8-flash in string content
  content = content.replace(/gemini-1\.5-flash/g, 'gemini-3.8-flash');
  
  const data = JSON.parse(content);
  
  // Remove pinData
  if (data.pinData) {
    data.pinData = {};
  }
  
  let geminiModel = 'NOT FOUND';
  let geminiCred = 'NOT FOUND';
  let webhookCred = 'NOT FOUND';
  let postgresCred = 'NOT FOUND';
  
  for (const node of data.nodes) {
    if (node.name === 'Gemini API') {
      node.parameters.authentication = 'genericCredentialType';
      node.parameters.genericAuthType = 'httpHeaderAuth';
      
      // Update endpoint if necessary, though the regex should have caught it
      if (node.parameters.url) {
        node.parameters.url = node.parameters.url.replace(/gemini-1\.5-flash/g, 'gemini-3.8-flash');
        geminiModel = 'gemini-3.8-flash (in endpoint)';
      }
      
      node.credentials = {
        httpHeaderAuth: {
          name: "Gemini API Auth"
        }
      };
      geminiCred = "Gemini API Auth";
    }
    
    if (node.name === 'Webhook') {
      if (node.credentials && node.credentials.httpHeaderAuth) {
        webhookCred = node.credentials.httpHeaderAuth.name;
      }
    }
    
    if (node.name === 'Supabase Insert') {
      if (node.credentials && node.credentials.postgres) {
        postgresCred = node.credentials.postgres.name;
      }
    }
    
    if (node.name === 'Validate & Fallback') {
      // Check if fallback model was updated
      if (node.parameters.jsCode.includes('gemini-3.8-flash')) {
        geminiModel = 'gemini-3.8-flash (in JS Code)';
      }
    }
  }
  
  fs.writeFileSync(p, JSON.stringify(data, null, 2));
  
  const isPinDataEmpty = Object.keys(data.pinData || {}).length === 0;
  
  console.log(`\n## ${path.basename(file)}`);
  console.log(`Gemini model: ${geminiModel}`);
  console.log(`Gemini credential: ${geminiCred}`);
  console.log(`Webhook credential: ${webhookCred}`);
  console.log(`Postgres credential: ${postgresCred}`);
  console.log(`pinData vazio: ${isPinDataEmpty ? 'YES' : 'NO'}`);
}
