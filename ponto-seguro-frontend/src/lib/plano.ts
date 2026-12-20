import { TAREFAS, type TarefaModelo } from '../data/tarefas';
import { ITENS_KIT, type ItemKitModelo, type CategoriaKit } from '../data/kit';
import { GUIAS, type Guia } from '../data/guias';
import { alertaDaRegiao } from '../data/alertas';
import { ORDEM_NIVEL } from './format';
import type { Estado, Municipio, Perfil, Posto, RiscoId, RiscoLocal, MembroTipo, PlanoFamiliar } from './types';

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

export type Tarefa = TarefaModelo;

/** A pessoa respondeu "Não sei" e o app também não sabe (não há mapa do bairro). */
export function naoSabeAreaDeRisco(perfil: Perfil, m: Municipio): boolean {
  return perfil.areaDeRisco === 'nao-sei' && !bairroDoPerfil(perfil, m);
}

/**
 * Menor número de pessoas que bate com quem foi marcado. Idoso, criança, bebê e grávida
 * são pessoas diferentes; quem toma remédio ou tem deficiência pode ser uma delas.
 */
export function minimoDePessoas(membros: Partial<Record<MembroTipo, number>>): number {
  const n = (t: MembroTipo) => membros[t] ?? 0;
  return Math.max(1, n('idoso') + n('crianca') + n('bebe') + n('gestante'), n('cronico'), n('pcd'));
}

function aplica(
  cond: { riscos?: RiscoId[]; membros?: MembroTipo[]; areaDeRisco?: boolean; seNaoSabeAreaDeRisco?: boolean },
  perfil: Perfil,
  m: Municipio,
): boolean {
  const riscos = riscosDoMunicipio(m);
  const porNaoSaber = Boolean(cond.seNaoSabeAreaDeRisco && naoSabeAreaDeRisco(perfil, m));
  if (cond.riscos && !porNaoSaber && !cond.riscos.some((r) => riscos.includes(r))) return false;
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

/** Quantos passos ficam em "Agora". Poucos, para nunca parecer uma lista impossível. */
export const LIMITE_AGORA = 3;

/**
 * Nota de prioridade: menor vem antes. A urgência do passo manda (faixas de 10),
 * e dentro da faixa o risco da cidade e o alerta da estação puxam o passo para cima.
 * O ajuste nunca passa de 9, então um passo de urgência 2 não fura a fila da urgência 1.
 */
export function prioridadeTarefa(t: Tarefa, perfil: Perfil, m: Municipio, hoje = new Date()): number {
  let ajuste = 0;
  if (t.riscos) {
    const daCidade = riscosOrdenados(m, hoje).filter((r) => t.riscos!.includes(r.risco));
    if (daCidade.some((r) => r.nivel === 'alto')) ajuste += 3;
    if (daCidade.some((r) => r.reforcadoPor)) ajuste += 5;
  }
  if (t.areaDeRisco && moraEmAreaDeRisco(perfil, m)) ajuste += 1;
  // Sem saber se a casa está em área de risco, descobrir isso vem antes de tudo.
  if (t.seNaoSabeAreaDeRisco && naoSabeAreaDeRisco(perfil, m)) ajuste += 9;
  return t.urgencia * 10 - Math.min(ajuste, 9);
}

/** Passos que valem para esta casa, na ordem em que devem ser feitos. */
export function gerarTarefas(perfil: Perfil, m: Municipio, hoje = new Date()): Tarefa[] {
  return TAREFAS.filter((t) => aplica(t, perfil, m))
    .map((t, i) => ({ t, i, p: prioridadeTarefa(t, perfil, m, hoje) }))
    .sort((a, b) => a.p - b.p || a.i - b.i)
    .map(({ t }) => t);
}

export type SituacaoTarefa = 'feita' | 'repetir' | 'agora' | 'depois';

export interface PassoDoPlano {
  tarefa: Tarefa;
  situacao: SituacaoTarefa;
  /** Data em que foi marcado como feito à mão. */
  feitaEm?: string;
  /** Feito porque o plano familiar ou a mochila já têm a informação. */
  automatica?: boolean;
  /** Para passos que se repetem e estão feitos: quando voltam. */
  repetirEm?: Date;
}

type EstadoPassos = Pick<Estado, 'tarefasFeitas' | 'kitTenho' | 'plano'>;

export function concluidaPelosDados(t: Tarefa, e: EstadoPassos): boolean {
  const c = t.concluidaPor;
  if (!c) return false;
  if ('kit' in c) return Boolean(e.kitTenho[c.kit]);
  if (c.plano === 'contatos') return e.plano.contatos.filter((x) => x.nome.trim() && x.telefone.trim()).length >= 2;
  return Boolean(e.plano.pontoPerto.trim() && e.plano.pontoLonge.trim());
}

/** Situação de um passo, sem olhar a fila: feito, hora de repetir ou pendente. */
function situacaoBase(t: Tarefa, e: EstadoPassos, hoje: Date): Omit<PassoDoPlano, 'tarefa' | 'situacao'> & { situacao: 'feita' | 'repetir' | 'pendente' } {
  const feitaEm = e.tarefasFeitas[t.id];
  if (!feitaEm) return concluidaPelosDados(t, e) ? { situacao: 'feita', automatica: true } : { situacao: 'pendente' };
  if (!t.repetirDias) return { situacao: 'feita', feitaEm };
  const repetirEm = adicionarDias(new Date(feitaEm), t.repetirDias);
  const h = new Date(hoje);
  h.setHours(0, 0, 0, 0);
  return h < repetirEm ? { situacao: 'feita', feitaEm, repetirEm } : { situacao: 'repetir', feitaEm };
}

/**
 * Monta a lista de passos da casa. Os que faltam (e os que voltaram para repetir)
 * formam uma fila por prioridade: os primeiros ficam em "Agora", o resto em "Depois".
 * Não existe "atrasado": o que importa é o próximo passo, não quando o app foi instalado.
 */
export function organizarPassos(perfil: Perfil, m: Municipio, e: EstadoPassos, hoje = new Date()): PassoDoPlano[] {
  let naFila = 0;
  return gerarTarefas(perfil, m, hoje).map((tarefa) => {
    const base = situacaoBase(tarefa, e, hoje);
    if (base.situacao === 'feita') return { tarefa, ...base, situacao: 'feita' };
    const situacao: SituacaoTarefa = naFila++ < LIMITE_AGORA ? (base.situacao === 'repetir' ? 'repetir' : 'agora') : 'depois';
    return { tarefa, ...base, situacao };
  });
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
