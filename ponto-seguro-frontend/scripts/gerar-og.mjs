// Gera public/og-1200x630.png (imagem de compartilhamento). Uso: node scripts/gerar-og.mjs
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const logo = await sharp(await readFile(new URL('../public/logo.svg', import.meta.url)))
  .resize({ height: 300 })
  .png()
  .toBuffer();

const fundo = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#f5f6f2"/>
  <rect x="0" y="560" width="1200" height="70" fill="#4d5382"/>
  <text x="400" y="230" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="700" fill="#2c2836">Ponto Seguro</text>
  <text x="400" y="310" font-family="Segoe UI, Arial, sans-serif" font-size="38" fill="#514d5e">O plano da sua família para</text>
  <text x="400" y="360" font-family="Segoe UI, Arial, sans-serif" font-size="38" fill="#514d5e">enchente, calor, frio e mais.</text>
  <text x="400" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#3c4169">Sem cadastro · funciona sem internet</text>
  <text x="600" y="606" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#ffffff">Não substitui médico, posto de saúde nem a Defesa Civil</text>
</svg>`);

await sharp(fundo)
  .composite([{ input: logo, left: 110, top: 150 }])
  .png({ compressionLevel: 9 })
  .toFile(new URL('../public/og-1200x630.png', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
console.log('ok');
