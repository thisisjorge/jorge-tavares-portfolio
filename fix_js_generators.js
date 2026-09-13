const fs = require('fs');
const path = require('path');

const files = [
  'generate_lead_v2.js',
  'generate_support_v2.js',
  'generate_auto_v2.js'
];

for (const file of files) {
  const p = path.resolve(__dirname, file);
  if (!fs.existsSync(p)) continue;
  
  let content = fs.readFileSync(p, 'utf8');
  content = content.replace(/gemini-1\.5-flash/g, 'gemini-3.8-flash');
  
  fs.writeFileSync(p, content);
  console.log(`Patched generator ${file}`);
}
