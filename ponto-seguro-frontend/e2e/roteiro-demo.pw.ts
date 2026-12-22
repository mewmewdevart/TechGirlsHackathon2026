import { expect, test, type Page } from '@playwright/test';

/**
 * O roteiro de 2 minutos do README, de ponta a ponta, num celular:
 * família de exemplo → Meu plano → Mochila → guia de Inundações → Estou fora de casa → modo offline.
 * Também cobre a tela Quando procurar a UBS e o Modo Agente de Saúde até o QR Code abrir o plano.
 *
 * As APIs externas (tempo, alertas, CEP) ficam bloqueadas: a demo precisa funcionar mesmo sem elas.
 */

test.beforeEach(async ({ context }) => {
  await context.route(/^https?:\/\/(?!localhost)/, (rota) => rota.abort());
});

async function abrirExemplo(page: Page) {
  await page.goto('./');
  await page.getByRole('button', { name: 'Ver com uma família de exemplo' }).click();
  await expect(page.getByText('Exemplo fictício:')).toBeVisible();
}

test('roteiro da demonstração: plano, mochila, guia e emergência fora de casa', async ({ page }) => {
  await abrirExemplo(page);
  await expect(page.getByRole('heading', { level: 1, name: /Meu plano em Vale das Águas/ })).toBeAttached();

  // 1) Mochila calculada para 4 pessoas: 4 litros por pessoa por dia, 3 dias.
  await page.goto('./#/kit');
  await expect(page.getByText('48 litros').first()).toBeVisible();

  // 2) O que fazer → Inundações, com antes, durante e depois.
  await page.getByRole('link', { name: 'O que fazer' }).first().click();
  await page.getByRole('link', { name: /Inundações/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Inundações' })).toBeVisible();
  await expect(page.getByText(/leptospirose/).first()).toBeAttached();

  // 3) Emergência → fora de casa → no carro, com a água subindo.
  await page.getByRole('link', { name: 'Emergência' }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Emergência' })).toBeVisible();
  await page.getByRole('link', { name: /Está na rua, no carro ou no transporte/ }).click();
  await page.getByRole('button', { name: /No carro ou na moto/ }).click();
  await page.getByRole('button', { name: /A água está subindo/ }).click();
  await expect(page.getByRole('heading', { name: /O que fazer agora: a água está subindo, no carro ou na moto/ })).toBeVisible();
});

test('modo offline: depois do primeiro acesso, o app abre sem internet', async ({ page, context }) => {
  await abrirExemplo(page);
  // Espera o service worker instalar e controlar a página, como acontece no celular de verdade.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise<void>((pronto) => navigator.serviceWorker.addEventListener('controllerchange', () => pronto(), { once: true }));
    }
  });

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('Você está sem internet.')).toBeVisible();
  await expect(page.getByText('Exemplo fictício:')).toBeVisible();

  await page.goto('./#/kit');
  await expect(page.getByText('48 litros').first()).toBeVisible();
  await page.goto('./#/guias/enchente');
  await expect(page.getByRole('heading', { level: 1, name: 'Inundações' })).toBeVisible();
  await page.goto('./#/saude');
  await expect(page.getByRole('heading', { level: 1, name: 'Quando procurar a UBS' })).toBeVisible();
});

test('quando procurar a UBS: sinais da região primeiro', async ({ page }) => {
  await abrirExemplo(page);
  await page.getByRole('link', { name: 'Emergência' }).first().click();
  await page.getByRole('link', { name: /Quando procurar a UBS ou a UPA/ }).click();
  await expect(page.getByRole('heading', { name: 'Mais prováveis em Vale das Águas' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Leptospirose/ })).toBeVisible();
});

test('modo agente de saúde: monta a ficha sem internet e o QR Code abre o plano da família', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./#/acs');
  await page.getByRole('button', { name: 'Não sei meu CEP' }).click();
  await page.getByRole('textbox', { name: 'Cidade' }).fill('Porto Alegre');
  await page.getByRole('combobox', { name: 'Estado' }).selectOption('RS');
  await page.getByRole('button', { name: 'Pessoa idosa' }).click();
  await page.getByRole('radiogroup', { name: 'Área de risco' }).getByText('Sim').click();
  await page.getByRole('button', { name: 'Montar a ficha da família' }).click();

  await expect(page.getByText('Prioridade alta na visita')).toBeVisible();
  const qr = page.getByRole('img', { name: /QR Code que abre o plano/ });
  await expect(qr).toBeVisible();

  // O link do QR Code, aberto "no celular da família" (outra aba, sem plano salvo).
  await page.getByRole('button', { name: 'Copiar link' }).click();
  await expect(page.getByText('Link copiado.')).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toMatch(/#\/receber\/[A-Za-z0-9_-]+$/);

  const familia = await context.newPage();
  await familia.goto(link);
  await expect(familia.getByRole('heading', { name: 'O plano da sua casa chegou' })).toBeVisible();
  await expect(familia.getByText('Porto Alegre – RS')).toBeVisible();
  await familia.getByRole('button', { name: 'Salvar o plano neste aparelho' }).click();
  await expect(familia.getByRole('heading', { name: /Seu plano está feito/ })).toBeVisible();
});

test.describe('tela que não carrega', () => {
  // Sem service worker, para o bloqueio abaixo valer também para arquivos já guardados.
  test.use({ serviceWorkers: 'block' });

  test('mostra o aviso com os números de emergência em vez de deixar o app em branco', async ({ page, context }) => {
    await abrirExemplo(page);
    await context.route(/\/assets\/Mochila-[^/]+\.js$/, (rota) => rota.abort());

    await page.goto('./#/kit');
    await expect(page.getByRole('heading', { name: 'Esta tela não abriu' })).toBeVisible();
    await expect(page.getByRole('link', { name: /193 Bombeiros/ })).toHaveAttribute('href', 'tel:193');
    // O resto do app continua de pé: o menu leva para outra tela.
    await page.getByRole('link', { name: 'Emergência' }).first().click();
    await expect(page.getByRole('heading', { level: 1, name: 'Emergência' })).toBeVisible();
  });
});
