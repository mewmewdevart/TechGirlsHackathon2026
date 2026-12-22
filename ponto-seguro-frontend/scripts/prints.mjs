// Gera os prints do README (computador 1440x900 e montagens de 3 telas de celular) a partir do build de produção.
// Uso: npm run build && npx vite preview --port 4173   (em outro terminal)
//      npm run prints [-- http://localhost:4173/]
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const BASE = (process.argv[2] ?? 'http://localhost:4173/').replace(/\/?$/, '/');
const SAIDA = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs', 'prints');
mkdirSync(SAIDA, { recursive: true });

const comum = { locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', reducedMotion: 'reduce', serviceWorkers: 'block' };
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' });

async function esperar(page, ms = 900) {
  await page.waitForLoadState('networkidle').catch(() => undefined);
  await page.waitForTimeout(ms);
}

async function abrir(page, rota) {
  await page.goto(`${BASE}#/${rota}`);
  await esperar(page);
}

async function carregarExemplo(page) {
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: 'Ver com uma família de exemplo' }).click();
  await page.getByText('Exemplo fictício:').waitFor();
  // Recarrega para o aviso "Família de exemplo carregada" não aparecer no print.
  await page.reload();
  await esperar(page, 1500);
}

async function foraNoCarro(page) {
  await abrir(page, 'fora');
  await page.getByRole('button', { name: /No carro ou na moto/ }).click();
  await page.getByRole('button', { name: /A água está subindo/ }).click();
  await esperar(page, 600);
}

async function fichaAcs(page) {
  await abrir(page, 'acs');
  await page.getByRole('button', { name: 'Não sei meu CEP' }).click();
  await page.getByRole('textbox', { name: 'Cidade' }).fill('Porto Alegre');
  await page.getByRole('combobox', { name: 'Estado' }).selectOption('RS');
  await page.getByRole('textbox', { name: /Bairro/ }).fill('Sarandi');
  await page.getByRole('button', { name: 'Pessoa idosa' }).click();
  await page.getByRole('button', { name: 'Bebê' }).click();
  await page.getByRole('radiogroup', { name: 'Área de risco' }).getByText('Sim').click();
  await page.getByRole('button', { name: 'Montar a ficha da família' }).click();
  await page.getByText(/Prioridade alta na visita/).waitFor();
  await esperar(page, 500);
}

async function linkDaFicha(page) {
  await page.getByRole('button', { name: 'Copiar link' }).click();
  return page.evaluate(() => navigator.clipboard.readText());
}

// ---------- Computador ----------
{
  const ctx = await browser.newContext({ ...comum, viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const foto = async (nome) => {
    await page.screenshot({ path: join(SAIDA, `${nome}.png`) });
    console.log(`computador: ${nome}.png`);
  };

  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await esperar(page);
  await foto('boas-vindas');

  await carregarExemplo(page);
  await foto('meu-plano');
  await abrir(page, 'guias/enchente');
  await foto('guia-enchente');
  await abrir(page, 'emergencia');
  await foto('emergencia');
  await foraNoCarro(page);
  await page.getByRole('button', { name: 'Simular (demonstração)' }).click();
  await esperar(page, 800);
  // Mostra as escolhas feitas e os passos logo abaixo, sem cortar nada sob o topo fixo.
  await page.evaluate(() => {
    const alvo = document.getElementById('pergunta-situacao');
    if (alvo) window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - 92 });
  });
  await page.waitForTimeout(300);
  await foto('fora-de-casa');
  await abrir(page, 'saude');
  await foto('quando-procurar-ubs');
  await abrir(page, 'avisos');
  await foto('avisos');
  await abrir(page, 'leitura');
  await foto('ajustes-de-leitura');
  await fichaAcs(page);
  await foto('modo-agente-saude');
  await ctx.close();
}

// ---------- Celular: 3 telas lado a lado ----------
{
  const ctx = await browser.newContext({
    ...comum,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await ctx.newPage();
  const telas = {};
  const tela = async (nome) => {
    telas[nome] = (await page.screenshot()).toString('base64');
  };

  await carregarExemplo(page);
  await tela('inicio');
  await abrir(page, 'preparo');
  await tela('passos');
  await abrir(page, 'kit');
  await tela('mochila');
  await abrir(page, 'guias');
  await tela('guias');
  await abrir(page, 'emergencia');
  await tela('emergencia');
  await abrir(page, 'plano');
  await tela('plano');
  await abrir(page, 'saude');
  await tela('saude');
  await fichaAcs(page);
  await tela('acs');
  const link = await linkDaFicha(page);
  await ctx.close();
  // O link abre "no celular da família", um aparelho que ainda não tem plano.
  const ctxFamilia = await browser.newContext({ ...comum, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const familia = await ctxFamilia.newPage();
  await familia.goto(link);
  await esperar(familia);
  telas.receber = (await familia.screenshot()).toString('base64');
  await ctxFamilia.close();

  const montagem = await browser.newPage({ viewport: { width: 1266, height: 892 }, deviceScaleFactor: 2 });
  for (const [nome, trio] of [
    ['celular-plano', ['inicio', 'passos', 'mochila']],
    ['celular-ajuda', ['guias', 'emergencia', 'plano']],
    ['celular-saude', ['saude', 'acs', 'receber']],
  ]) {
    await montagem.setContent(`<!doctype html><html><body style="margin:0;background:#e6e9e0;display:flex;gap:24px;padding:24px;box-sizing:border-box;width:1266px;height:892px">
      ${trio.map((t) => `<img src="data:image/png;base64,${telas[t]}" style="width:390px;height:844px;display:block;border-radius:18px;box-shadow:0 2px 10px rgba(44,40,54,.12)">`).join('')}
    </body></html>`);
    await montagem.waitForTimeout(200);
    await montagem.screenshot({ path: join(SAIDA, `${nome}.png`) });
    console.log(`celular: ${nome}.png`);
  }
}

await browser.close();
console.log(`Prints salvos em ${SAIDA}`);
