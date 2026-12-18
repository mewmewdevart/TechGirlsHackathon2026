import type { Regiao, RiscoId } from '../lib/types';

export interface AlertaSazonal {
  id: string;
  titulo: string;
  resumo: string;
  fonte: string;
  publicadoEm: string;
  validadeDias: number;
  efeitos: Partial<Record<Regiao, { riscos: RiscoId[]; texto: string }>>;
}

export const ALERTAS: AlertaSazonal[] = [
  {
    id: 'el-nino-2026',
    titulo: 'El Niño 2026–2027',
    resumo:
      'O aquecimento do Oceano Pacífico muda o clima no Brasil por vários meses. Ele não causa desastres sozinho, mas deixa alguns mais prováveis.',
    fonte: 'Alerta fictício inspirado nos cenários públicos do Inmet, do Cemaden e do Painel El Niño',
    publicadoEm: '2026-12-01',
    validadeDias: 45,
    efeitos: {
      Sul: { riscos: ['chuva', 'vendaval'], texto: 'Mais chuva e temporais que o normal, com risco de enchentes.' },
      Sudeste: { riscos: ['calor'], texto: 'Ondas de calor mais frequentes.' },
      'Centro-Oeste': { riscos: ['calor'], texto: 'Ondas de calor mais frequentes.' },
      Nordeste: { riscos: ['seca', 'calor'], texto: 'Menos chuva que o normal, com seca mais longa.' },
      Norte: { riscos: ['seca', 'fumaca', 'calor'], texto: 'Seca e queimadas mais fortes, com rios mais baixos.' },
    },
  },
];

export function alertaDaRegiao(regiao: Regiao) {
  for (const a of ALERTAS) {
    const efeito = a.efeitos[regiao];
    if (efeito) return { alerta: a, efeito };
  }
  return undefined;
}
