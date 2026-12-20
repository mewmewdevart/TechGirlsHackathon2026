import { semRepetirOficiais, type AvisoTempo } from '../src/lib/clima';
import { describe, expect, it } from 'vitest';
import { LUGARES, PASSOS_FORA, ROTEIRO_LIGACAO, SITUACOES } from '../src/data/foraDeCasa';
import { GUIAS, NUMEROS_EMERGENCIA } from '../src/data/guias';
import { alertasDoLocal, type RespostaInmet } from '../src/lib/inmet';
import {
  descreverPrecisao,
  formatarPosicao,
  linkMapaPosicao,
  linkSmsPosicao,
  mensagemPosicao,
  POSICAO_DEMO,
  posicaoEmVoz,
} from '../src/lib/posicao';

describe('Estou fora de casa: conteúdo', () => {
  it('tem de 3 a 6 passos para cada lugar e cada situação', () => {
    for (const s of SITUACOES) {
      for (const l of LUGARES) {
        const passos = PASSOS_FORA[s.id][l.id];
        expect(passos.length, `${s.id}/${l.id}`).toBeGreaterThanOrEqual(3);
        expect(passos.length, `${s.id}/${l.id}`).toBeLessThanOrEqual(6);
        for (const p of passos) expect(p.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('cada situação leva a um guia que existe e liga para números de emergência', () => {
    const numeros: string[] = NUMEROS_EMERGENCIA.map((n) => n.numero);
    for (const s of SITUACOES) {
      expect(GUIAS.some((g) => g.id === s.guia)).toBe(true);
      expect(s.ligar.every((n) => numeros.includes(n))).toBe(true);
    }
  });

  it('no carro com água subindo, manda sair cedo e não religar o carro', () => {
    const texto = PASSOS_FORA.agua.carro.join(' ').toLowerCase();
    expect(texto).toContain('não tente ligar');
    expect(texto).toContain('saia logo');
    expect(texto).toContain('janela');
  });

  it('o roteiro da ligação pede ponto de referência', () => {
    expect(ROTEIRO_LIGACAO.join(' ')).toContain('ponto de referência');
  });
});

describe('Estou fora de casa: posição', () => {
  const p = { lat: -23.550519, lng: -46.633309 };

  it('formata com 5 casas, que é cerca de 1 metro', () => {
    expect(formatarPosicao(p)).toBe('-23.55052, -46.63331');
  });

  it('monta link de mapa e SMS com a posição', () => {
    expect(linkMapaPosicao(p)).toBe('https://www.google.com/maps/search/?api=1&query=-23.55052,-46.63331');
    expect(mensagemPosicao(p)).toContain('-23.55052, -46.63331');
    expect(linkSmsPosicao(p).startsWith('sms:?&body=')).toBe(true);
    expect(decodeURIComponent(linkSmsPosicao(p))).toContain('Preciso de ajuda');
  });

  it('dita os números um a um, com "menos" e "vírgula"', () => {
    expect(posicaoEmVoz({ lat: -3.1, lng: 10.25 })).toBe('Latitude: menos 3 vírgula 1 0 0 0 0. Longitude: 1 0 vírgula 2 5 0 0 0.');
  });

  it('descreve a precisão em palavras simples', () => {
    expect(descreverPrecisao(8)).toContain('bem certo');
    expect(descreverPrecisao(143)).toBe('Pode errar até 140 metros');
    expect(descreverPrecisao(2500)).toContain('2,5 km');
  });

  it('a posição de demonstração é marcada como simulada', () => {
    expect(POSICAO_DEMO.simulada).toBe(true);
  });

  it('acha o alerta do INMET só pela posição, sem código da cidade', () => {
    const area = JSON.stringify({ type: 'Polygon', coordinates: [[[-47, -24], [-46, -24], [-46, -23], [-47, -23], [-47, -24]]] });
    const resposta: RespostaInmet = {
      hoje: [{ id: 1, descricao: 'Tempestade', severidade: 'Perigo', inicio: '2026-12-18 10:00:00', fim: '2026-12-19 10:00:00', poligono: area }],
    };
    expect(alertasDoLocal(resposta, { coords: p })).toHaveLength(1);
    expect(alertasDoLocal(resposta, { coords: { lat: -10, lng: -40 } })).toHaveLength(0);
  });
});

describe('Estou fora de casa: rota', () => {
  it('abre em #/fora e acende a aba Emergência', async () => {
    const { abaDaRota, lerRota } = await import('../src/lib/router');
    expect(lerRota('#/fora')).toEqual({ nome: 'fora' });
    expect(abaDaRota({ nome: 'fora' })).toBe('emergencia');
  });
});

describe('Dados desatualizados (sem internet)', () => {
  it('descreve a idade dos dados em palavras simples', async () => {
    const { idadeDosDados, estaVelho, dataLocal } = await import('../src/lib/atualizacao');
    const agora = new Date(2026, 11, 18, 22, 0);
    expect(idadeDosDados(new Date(2026, 11, 18, 21, 59), agora)).toBe('agora há pouco');
    expect(idadeDosDados(new Date(2026, 11, 18, 21, 35), agora)).toBe('há 25 minutos');
    expect(idadeDosDados(new Date(2026, 11, 18, 19, 0), agora)).toBe('há 3 horas');
    expect(idadeDosDados(new Date(2026, 11, 17, 21, 52), agora)).toBe('ontem às 21:52');
    expect(idadeDosDados(new Date(2026, 11, 12, 8, 5), agora)).toBe('12/12 às 08:05');
    expect(estaVelho(new Date(2026, 11, 18, 20, 0), agora)).toBe(false);
    expect(estaVelho(new Date(2026, 11, 18, 18, 0), agora)).toBe(true);
    expect(dataLocal(agora)).toBe('2026-12-18');
  });

  it('com a hora atual, esconde alertas do INMET que já terminaram', () => {
    const resposta: RespostaInmet = {
      hoje: [
        { id: 1, descricao: 'Tempestade', severidade: 'Perigo', inicio: '2026-12-17 00:00:00', fim: '2026-12-17 23:59:00', geocodes: '123' },
        { id: 2, descricao: 'Chuvas Intensas', severidade: 'Perigo', inicio: '2026-12-18 00:00:00', fim: '2026-12-19 23:59:00', geocodes: '123' },
      ],
    };
    const agora = new Date(2026, 11, 18, 12, 0);
    expect(alertasDoLocal(resposta, { ibge: '123' }, agora).map((a) => a.id)).toEqual(['2']);
    expect(alertasDoLocal(resposta, { ibge: '123' })).toHaveLength(2);
  });
});

describe('Política de Privacidade', () => {
  it('abre em #/privacidade', async () => {
    const { lerRota } = await import('../src/lib/router');
    expect(lerRota('#/privacidade')).toEqual({ nome: 'privacidade' });
  });
});

describe('Pesquisa e avisos em página própria', () => {
  it('abrem em #/pesquisar e #/avisos (e o link antigo #/busca continua funcionando)', async () => {
    const { lerRota } = await import('../src/lib/router');
    expect(lerRota('#/pesquisar')).toEqual({ nome: 'pesquisar' });
    expect(lerRota('#/busca')).toEqual({ nome: 'pesquisar' });
    expect(lerRota('#/avisos')).toEqual({ nome: 'avisos' });
  });

  it('o sino conta só os avisos ainda não vistos, e volta a contar quando chega um novo', async () => {
    const { contarNaoLidos, marcarComoLidos } = await import('../src/lib/avisosLidos');
    const hoje = ['inmet-1', 'tempo-chuva-2026-12-19'];
    expect(contarNaoLidos(hoje)).toBe(2);
    marcarComoLidos(hoje);
    expect(contarNaoLidos(hoje)).toBe(0);
    expect(contarNaoLidos([...hoje, 'inmet-2'])).toBe(1);
    expect(contarNaoLidos(['tempo-chuva-2026-12-21'])).toBe(1);
  });
});

describe('Cores da Capi', () => {
  it('a roupa da Capi usa exatamente as cores oficiais do app', async () => {
    const { COR } = await import('../src/lib/cores');
    // Lê o CSS direto do disco (o Vitest devolve o CSS vazio quando ele é importado). O projeto não tem os tipos do Node.
    // @ts-expect-error módulo do Node sem tipos instalados
    const { readFileSync } = (await import('node:fs')) as { readFileSync: (p: URL, c: string) => string };
    const css = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf-8');
    const nomeCss = (k: string) => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    for (const [nome, valor] of Object.entries(COR)) {
      expect(css, nome).toContain(`--color-${nomeCss(nome)}: ${valor};`);
    }
  });
});

describe('avisos do app junto com os alertas oficiais', () => {
  const aviso = (guia: AvisoTempo['guia'], data: string): AvisoTempo => ({ id: guia, nivel: 'perigo', titulo: 't', texto: 't', data, guia });
  const oficial = { guia: 'tempestade' as const, inicio: '2026-12-20 00:00:00', fim: '2026-12-20 23:59:00' };

  it('some o aviso do app que repete um alerta oficial do mesmo tipo no mesmo dia', () => {
    expect(semRepetirOficiais([aviso('tempestade', '2026-12-20')], [oficial])).toEqual([]);
  });

  it('fica o aviso de outro tipo ou de outro dia', () => {
    const outros = [aviso('calor', '2026-12-20'), aviso('tempestade', '2026-12-22')];
    expect(semRepetirOficiais(outros, [oficial])).toEqual(outros);
  });
});
