import { soDigitos } from './local';
import type { MembroTipo, Nivel, RiscoId } from './types';

export const semAcento = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const fmtData = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' });
const fmtDataLonga = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

export const dataCurta = (d: Date) => fmtData.format(d).replace('.', '');
export const dataLonga = (d: Date | string) =>
  fmtDataLonga.format(typeof d === 'string' ? new Date(d.length === 10 ? d + 'T00:00:00' : d) : d);

export const km = (n: number) => (n < 1 ? `${Math.round(n * 1000)} m` : `${n.toFixed(1).replace('.', ',')} km`);

export const NOME_RISCO: Record<RiscoId, string> = {
  chuva: 'Inundações',
  deslizamento: 'Deslizamentos',
  vendaval: 'Vendaval',
  calor: 'Calor extremo',
  frio: 'Baixas temperaturas',
  seca: 'Estiagem',
  fumaca: 'Incêndios florestais',
  dengue: 'Dengue',
};

export const NOME_RISCO_CURTO: Record<RiscoId, string> = {
  chuva: 'inundação',
  deslizamento: 'deslizamento',
  vendaval: 'vendaval',
  calor: 'calor extremo',
  frio: 'frio intenso',
  seca: 'estiagem',
  fumaca: 'incêndio no mato',
  dengue: 'dengue',
};

const fmtLista = new Intl.ListFormat('pt-BR', { style: 'long', type: 'conjunction' });
export const lista = (itens: string[]) => fmtLista.format(itens);

export const ORDEM_NIVEL: Record<Nivel, number> = { alto: 0, moderado: 1, baixo: 2 };

export const NOME_MEMBRO: Record<MembroTipo, { singular: string; plural: string; ajuda: string }> = {
  idoso: { singular: 'Pessoa idosa', plural: 'Pessoas idosas', ajuda: '60 anos ou mais' },
  crianca: { singular: 'Criança', plural: 'Crianças', ajuda: '2 a 12 anos' },
  bebe: { singular: 'Bebê', plural: 'Bebês', ajuda: 'até 2 anos' },
  gestante: { singular: 'Grávida', plural: 'Grávidas', ajuda: 'gestante' },
  cronico: { singular: 'Pessoa que toma remédio todo dia', plural: 'Pessoas que tomam remédio todo dia', ajuda: 'pressão alta, diabetes, asma…' },
  pcd: { singular: 'Pessoa com deficiência', plural: 'Pessoas com deficiência ou dificuldade para andar', ajuda: 'cadeira de rodas, bengala, surdez…' },
  pet: { singular: 'Bicho de estimação', plural: 'Bichos de estimação', ajuda: 'cachorro, gato…' },
};

export const ORDEM_MEMBROS: MembroTipo[] = ['idoso', 'crianca', 'bebe', 'gestante', 'cronico', 'pcd', 'pet'];

export function mascaraTelefone(v: string): string {
  const d = soDigitos(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export const uid = () => Math.random().toString(36).slice(2, 10);
