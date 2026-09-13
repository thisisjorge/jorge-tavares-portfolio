const fs = require('fs');
const path = require('path');

const files = [
  'infra/n8n/portfolio-lead-qualification-v2.json',
  'infra/n8n/portfolio-support-triage-v2.json',
  'infra/n8n/portfolio-automation-visualizer-v2.json'
];

for (const file of files) {
  const p = path.resolve(__dirname, file);
  if (fs.existsSync(p)) {
    const data = JSON.parse(fs.readFileSync(p, 'utf8'));
    
    // Fix nodes
    for (const node of data.nodes) {
      if (node.name === 'Prepare AI Input' && node.parameters.jsCode) {
        node.parameters.jsCode = node.parameters.jsCode.replace('$input.first().json.body', '$input.first().json');
      }
      
      if (node.name === 'Supabase Insert' && node.type === 'n8n-nodes-base.postgres') {
        if (!node.credentials) {
          node.credentials = {
            postgres: {
              name: "Supabase"
            }
          };
        }
      }
    }
    
    fs.writeFileSync(p, JSON.stringify(data, null, 2));
    console.log(`Fixed ${file}`);
  }
}
