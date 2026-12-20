import { describe, expect, it } from 'vitest';
import { classesLeitura, LEITURA_PADRAO, leituraAlterada, mudarTamanho, normalizarLeitura, TAMANHOS_TEXTO } from '../src/lib/leitura';
import { lerRota } from '../src/lib/router';
import { normalizar } from '../src/lib/store';

describe('ajustes de leitura', () => {
  it('começa no tamanho normal, sem nenhum ajuste ligado', () => {
    expect(normalizarLeitura(undefined)).toEqual(LEITURA_PADRAO);
    expect(leituraAlterada(LEITURA_PADRAO)).toBe(false);
  });

  it('quem tinha "Texto maior" ligado continua com a letra grande', () => {
    expect(normalizarLeitura({ textoGrande: true }).tamanhoTexto).toBe(115);
    expect(normalizar({ preferencias: { textoGrande: true } }).preferencias.tamanhoTexto).toBe(115);
    expect(normalizarLeitura({ textoGrande: false }).tamanhoTexto).toBe(100);
  });

  it('ignora tamanhos fora da lista e valores que não são sim ou não', () => {
    const p = normalizarLeitura({ tamanhoTexto: 999, altoContraste: 'sim', destacarLinks: true });
    expect(p.tamanhoTexto).toBe(100);
    expect(p.altoContraste).toBe(false);
    expect(p.destacarLinks).toBe(true);
  });

  it('A− e A+ andam um passo e param nas pontas', () => {
    expect(mudarTamanho(100, 1)).toBe(115);
    expect(mudarTamanho(100, -1)).toBe(90);
    expect(mudarTamanho(TAMANHOS_TEXTO[0], -1)).toBe(TAMANHOS_TEXTO[0]);
    expect(mudarTamanho(150, 1)).toBe(150);
    expect(mudarTamanho(123, 1)).toBe(115);
  });

  it('liga no <html> só as classes escolhidas', () => {
    expect(classesLeitura({ ...LEITURA_PADRAO, altoContraste: true, tamanhoTexto: 130 })).toEqual({
      'texto-grande': true,
      'alto-contraste': true,
      'destacar-links': false,
      'sem-animacao': false,
      'espaco-linhas': false,
    });
    expect(classesLeitura({ ...LEITURA_PADRAO, tamanhoTexto: 90 })['texto-grande']).toBe(false);
  });

  it('som das notificações vem ligado por padrão e não conta como ajuste de leitura', () => {
    expect(normalizarLeitura(undefined).somNotificacoes).toBe(true);
    expect(normalizarLeitura({ somNotificacoes: false }).somNotificacoes).toBe(false);
    expect(normalizarLeitura({ somNotificacoes: 'nao' }).somNotificacoes).toBe(true);
    expect(leituraAlterada({ ...LEITURA_PADRAO, somNotificacoes: false })).toBe(false);
  });

  it('a página abre pelo endereço #/leitura', () => {
    expect(lerRota('#/leitura')).toEqual({ nome: 'leitura' });
  });
});
