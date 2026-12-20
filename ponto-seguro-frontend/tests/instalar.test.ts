import { describe, expect, it } from 'vitest';
import { comoInstalar, detectarAparelho, ondeFicaOAtalho } from '../src/lib/instalar';

const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  ipad: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  android: 'Mozilla/5.0 (Linux; Android 15; SM-A556E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36',
  windowsChrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36',
  windowsEdge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 Edg/140.0',
  macChrome: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36',
  macSafari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  firefox: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0',
};

describe('instalar no celular e no computador', () => {
  it('reconhece o aparelho pelo navegador', () => {
    expect(detectarAparelho(UA.iphone)).toBe('iphone');
    expect(detectarAparelho(UA.ipad, 5)).toBe('iphone');
    expect(detectarAparelho(UA.android)).toBe('android');
    expect(detectarAparelho(UA.windowsChrome)).toBe('computador');
    expect(detectarAparelho(UA.windowsEdge)).toBe('computador');
    expect(detectarAparelho(UA.macChrome)).toBe('computador');
    expect(detectarAparelho(UA.macSafari)).toBe('mac-safari');
    expect(detectarAparelho(UA.firefox)).toBe('firefox');
  });

  it('explica como instalar em cada aparelho', () => {
    expect(comoInstalar('iphone')).toContain('Adicionar à Tela de Início');
    expect(comoInstalar('android')).toContain('Instalar app');
    expect(comoInstalar('computador')).toContain('área de trabalho');
    expect(comoInstalar('mac-safari')).toContain('Adicionar ao Dock');
    expect(comoInstalar('firefox')).toContain('Chrome ou no Edge');
  });

  it('diz onde fica o atalho depois de instalar', () => {
    expect(ondeFicaOAtalho('android')).toContain('tela inicial');
    expect(ondeFicaOAtalho('computador')).toContain('área de trabalho');
    expect(ondeFicaOAtalho('mac-safari')).toContain('Dock');
  });
});
