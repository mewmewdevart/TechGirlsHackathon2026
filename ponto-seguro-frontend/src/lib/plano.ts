import { TAREFAS, type TarefaModelo } from '../data/tarefas';
import { ITENS_KIT, type ItemKitModelo, type CategoriaKit } from '../data/kit';
import { GUIAS, type Guia } from '../data/guias';
import { alertaDaRegiao } from '../data/alertas';
import { ORDEM_NIVEL } from './format';
import type { Municipio, Perfil, Posto, RiscoId, RiscoLocal, MembroTipo, PlanoFamiliar } from './types';

export function riscosDoMunicipio(m: Municipio): RiscoId[] {
  return m.riscos.filter((r) => r.nivel !== 'baixo').map((r) => r.risco);
}

export function riscosOrdenados(m: Municipio, hoje = new Date()): (RiscoLocal & { reforcadoPor?: string })[] {
  const sazonal = alertaDaRegiao(m.regiao);
  const ativo = sazonal && !alertaVencido(sazonal.alerta.publicadoEm, sazonal.alerta.validadeDias, hoje);
  return m.riscos
    .map((r) => ({
      ...r,
      reforcadoPor: ativo && sazonal.efeito.riscos.includes(r.risco) ? sazonal.alerta.titulo : undefined,
    }))
    .sort((a, b) => ORDEM_NIVEL[a.nivel] - ORDEM_NIVEL[b.nivel] || Number(Boolean(b.reforcadoPor)) - Number(Boolean(a.reforcadoPor)));
}

export function pessoasNaCasa(perfil: Perfil): number {
  return Math.max(1, Math.round(perfil.pessoas) || 1);
}

function temMembro(perfil: Perfil, tipos: MembroTipo[]): boolean {
  return tipos.some((t) => (perfil.membros[t] ?? 0) > 0);
}

export function moraEmAreaDeRisco(perfil: Perfil, m: Municipio): boolean {
  if (perfil.areaDeRisco === 'sim') return true;
  if (perfil.areaDeRisco === 'nao') return false;
  return Boolean(bairroDoPerfil(perfil, m)?.areaDeRisco);
}

export function bairroDoPerfil(perfil: Perfil, m: Municipio) {
  const nome = perfil.endereco.bairro.trim().toLowerCase();
  return m.bairros.find((b) => b.nome.toLowerCase() === nome);
}

export interface Tarefa extends TarefaModelo {
  prazo: Date;
}

function aplica(
  cond: { riscos?: RiscoId[]; membros?: MembroTipo[]; areaDeRisco?: boolean },
  perfil: Perfil,
  m: Municipio,
): boolean {
  const riscos = riscosDoMunicipio(m);
  if (cond.riscos && !cond.riscos.some((r) => riscos.includes(r))) return false;
  if (cond.membros && !temMembro(perfil, cond.membros)) return false;
  if (cond.areaDeRisco && !moraEmAreaDeRisco(perfil, m)) return false;
  return true;
}

export function adicionarDias(base: Date, dias: number): Date {
  const d = new Date(base);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + dias);
  return d;
}

export function gerarTarefas(perfil: Perfil, m: Municipio): Tarefa[] {
  const inicio = new Date(perfil.criadoEm);
  return TAREFAS.filter((t) => aplica(t, perfil, m))
    .map((t) => ({ ...t, prazo: adicionarDias(inicio, t.prazoDias) }))
    .sort((a, b) => a.prazo.getTime() - b.prazo.getTime());
}

export type SituacaoTarefa = 'feita' | 'atrasada' | 'esta-semana' | 'depois';

export function situacaoTarefa(t: Tarefa, feitas: Record<string, string>, hoje = new Date()): SituacaoTarefa {
  if (feitas[t.id]) return 'feita';
  const h = new Date(hoje);
  h.setHours(0, 0, 0, 0);
  const diff = (t.prazo.getTime() - h.getTime()) / 86_400_000;
  if (diff < 0) return 'atrasada';
  if (diff <= 7) return 'esta-semana';
  return 'depois';
}

export interface ItemKit extends ItemKitModelo {
  quantidadeTexto?: string;
}

export function gerarKit(perfil: Perfil, m: Municipio): ItemKit[] {
  const ctx = { pessoas: pessoasNaCasa(perfil), membros: perfil.membros };
  return ITENS_KIT.filter((i) => aplica(i, perfil, m)).map((i) => ({
    ...i,
    quantidadeTexto: i.quantidade?.(ctx),
  }));
}

export function agruparKit(itens: ItemKit[]): [CategoriaKit, ItemKit[]][] {
  const mapa = new Map<CategoriaKit, ItemKit[]>();
  for (const i of itens) {
    const lista = mapa.get(i.categoria) ?? [];
    lista.push(i);
    mapa.set(i.categoria, lista);
  }
  return [...mapa.entries()];
}

export function guiasOrdenados(m: Municipio | undefined): { relevantes: Guia[]; outros: Guia[] } {
  if (!m) return { relevantes: [], outros: GUIAS };
  const riscos = riscosDoMunicipio(m);
  const relevantes = GUIAS.filter((g) => g.riscos.some((r) => riscos.includes(r)));
  return { relevantes, outros: GUIAS.filter((g) => !relevantes.includes(g)) };
}

export function distanciaKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export interface PostoComDistancia extends Posto {
  distanciaKm: number;
}

export function postosPorDistancia(perfil: Perfil, m: Municipio): PostoComDistancia[] {
  const bairro = bairroDoPerfil(perfil, m) ?? m.bairros[0];
  if (!bairro) return [];
  return m.postos
    .map((p) => ({ ...p, distanciaKm: distanciaKm(bairro, p) }))
    .sort((a, b) => a.distanciaKm - b.distanciaKm);
}

export function alertaVencido(publicadoEm: string, validadeDias: number, hoje = new Date()): boolean {
  const pub = new Date(publicadoEm + 'T00:00:00');
  return (hoje.getTime() - pub.getTime()) / 86_400_000 > validadeDias;
}

export function porcentagem(parte: number, total: number): number {
  return total === 0 ? 0 : Math.round((parte / total) * 100);
}

export function semanaDe(d = new Date()): string {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dia = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dia);
  const ano = t.getUTCFullYear();
  const semana = Math.ceil(((t.getTime() - Date.UTC(ano, 0, 1)) / 86400000 + 1) / 7);
  return `${ano}-S${semana}`;
}

export function pendenciasPlano(p: PlanoFamiliar): number {
  const contatos = p.contatos.filter((c) => c.nome && c.telefone).length >= 2;
  const encontro = Boolean(p.pontoPerto && p.pontoLonge);
  const quem = p.responsabilidades.some((r) => r.quem && r.cuidaDe);
  return [contatos, encontro, quem].filter((ok) => !ok).length;
}
