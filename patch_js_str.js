const fs = require('fs');
const path = require('path');

const jsFiles = [
  'generate_lead_v2.js',
  'generate_support_v2.js',
  'generate_auto_v2.js'
];

for (const file of jsFiles) {
  const p = path.resolve(__dirname, file);
  if (!fs.existsSync(p)) continue;
  
  let content = fs.readFileSync(p, 'utf8');
  content = content.replace('const geminiNode = $item(\\"0\\").$node[\\"Gemini API\\"];', 'let geminiNode = null;\\ntry { geminiNode = $item(\\"0\\").$node[\\"Gemini API\\"]; } catch (e) {}');
  fs.writeFileSync(p, content);
  console.log(`Patched JS ${file}`);
}
