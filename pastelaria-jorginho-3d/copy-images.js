import fs from 'fs';
import path from 'path';

const targetDir = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const brainDir = 'C:\\Users\\Josean\\.gemini\\antigravity\\brain\\a0ebb895-7a89-47bc-a10a-aa443307f197';
const files = fs.readdirSync(brainDir);

const mappings = [
  { prefix: 'pastel_carne_especial_', dest: 'pastel_carne_especial.jpg' },
  { prefix: 'pastel_queijo_bacon_', dest: 'pastel_queijo_bacon.jpg' },
  { prefix: 'caldo_de_cana_', dest: 'caldo_de_cana.jpg' },
  { prefix: 'pastel_doce_nutella_', dest: 'pastel_doce_nutella.jpg' }
];

mappings.forEach(({ prefix, dest }) => {
  const match = files.find(f => f.startsWith(prefix) && f.endsWith('.jpg'));
  if (match) {
    const src = path.join(brainDir, match);
    const dst = path.join(targetDir, dest);
    fs.copyFileSync(src, dst);
    console.log(`Copied ${match} -> ${dest}`);
  }
});
