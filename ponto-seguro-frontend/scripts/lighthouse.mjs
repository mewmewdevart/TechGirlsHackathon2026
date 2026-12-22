// Mede o build de produção com o Lighthouse, no celular e no computador, e salva os relatórios em docs/lighthouse.
// Uso: npm run build && npx vite preview --port 4173   (em outro terminal)
//      npm run lighthouse [-- http://localhost:4173/]
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const url = process.argv[2] ?? 'http://localhost:4173/';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const saida = join(raiz, 'docs', 'lighthouse');
mkdirSync(saida, { recursive: true });

const CATEGORIAS = ['performance', 'accessibility', 'best-practices', 'seo'];
const NOMES = { performance: 'Desempenho', accessibility: 'Acessibilidade', 'best-practices': 'Boas práticas', seo: 'SEO' };
const resumo = { url, medidoEm: new Date().toISOString(), lighthouse: '', resultados: {} };

for (const aparelho of ['celular', 'computador']) {
  const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-sandbox']});
  try {
    const config = aparelho === 'computador' ? (await import('lighthouse/core/config/desktop-config.js')).default : undefined;
    const r = await lighthouse(url, { port: chrome.port, output: 'html', onlyCategories: CATEGORIAS, locale: 'pt-BR' }, config);
    writeFileSync(join(saida, `relatorio-${aparelho}.html`), r.report);
    resumo.lighthouse = r.lhr.lighthouseVersion;
    resumo.resultados[aparelho] = Object.fromEntries(CATEGORIAS.map((c) => [c, Math.round((r.lhr.categories[c].score ?? 0) * 100)]));
    const linha = CATEGORIAS.map((c) => `${NOMES[c]} ${resumo.resultados[aparelho][c]}`).join(' · ');
    console.log(`${aparelho}: ${linha}`);
  } finally {
    await chrome.kill();
  }
}

writeFileSync(join(saida, 'resumo.json'), JSON.stringify(resumo, null, 2) + '\n');
console.log(`Relatórios salvos em ${saida}`);
