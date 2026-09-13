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
  
  // Fix JSON injection
  content = content.replace(/\\{\\{(\\$json\\.ai_input)\\}\\}/g, '{{JSON.stringify($json.ai_input)}}');
  
  // Fix Node access crash
  const badNodeAccess = 'const geminiNode = $item("0").$node["Gemini API"];';
  const goodNodeAccess = 'let geminiNode = null;\ntry { geminiNode = $item("0").$node["Gemini API"]; } catch (e) {}';
  content = content.replace(badNodeAccess, goodNodeAccess);
  
  fs.writeFileSync(p, content);
  console.log(`Patched generator ${file}`);
}
