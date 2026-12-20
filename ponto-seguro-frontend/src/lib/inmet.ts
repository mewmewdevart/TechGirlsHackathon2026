import { useEffect, useSyncExternalStore } from 'react';
import type { GuiaId } from '../data/guias';
import { semAcento } from './format';
import { semFalhar } from './seguro';
import { aoApagarTudo } from './store';

export const URL_INMET = 'https://apiprevmet3.inmet.gov.br/avisos/ativos';
export const URL_PORTAL_INMET = 'https://portal.inmet.gov.br/';
const CHAVE_CACHE = 'meu-ponto-seguro:inmet';
const VALIDADE_MS = 30 * 60 * 1000;

export interface AvisoInmet {
  id: number;
  id_aviso?: number;
  descricao: string;
  severidade: string;
  inicio: string;
  fim: string;
  geocodes?: string;
  poligono?: string;
  riscos?: string[];
  instrucoes?: string[];
  encerrado?: boolean;
}

export interface RespostaInmet {
  hoje?: AvisoInmet[];
  futuro?: AvisoInmet[];
}

export interface AlertaOficial {
  id: string;
  evento: string;
  severidade: string;
  nivel: 'atencao' | 'perigo';
  inicio: string;
  fim: string;
  riscos: string[];
  instrucoes: string[];
  guia: GuiaId | null;
}

export interface LocalAlerta {
  ibge?: string;
  coords?: { lat: number; lng: number } | null;
}

type Anel = [number, number][];

function dentroDoAnel(lng: number, lat: number, anel: Anel): boolean {
  let dentro = false;
  for (let i = 0, j = anel.length - 1; i < anel.length; j = i++) {
    const [xi, yi] = anel[i];
    const [xj, yj] = anel[j];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}

export function pontoNaArea(lat: number, lng: number, geojson: string | undefined): boolean {
  if (!geojson) return false;
  try {
    const forma = JSON.parse(geojson) as { type: string; coordinates: unknown };
    const poligonos = (forma.type === 'MultiPolygon' ? forma.coordinates : [forma.coordinates]) as Anel[][];
    return poligonos.some(([externo, ...buracos]) => dentroDoAnel(lng, lat, externo) && !buracos.some((b) => dentroDoAnel(lng, lat, b)));
  } catch {
    return false;
  }
}

export function guiaDoEvento(descricao: string): GuiaId | null {
  const d = semAcento(descricao);
  if (d.includes('tempestade')) return 'tempestade';
  if (d.includes('chuva')) return 'enchente';
  if (d.includes('vendaval') || d.includes('vento')) return 'vendaval';
  if (d.includes('calor')) return 'calor';
  if (d.includes('temperatura') || d.includes('geada') || d.includes('frio')) return 'frio';
  if (d.includes('umidade') || d.includes('seca') || d.includes('estiagem')) return 'seca';
  if (d.includes('incendio') || d.includes('fumaca') || d.includes('queimada')) return 'fumaca';
  return null;
}

function valeParaOLocal(aviso: AvisoInmet, local: LocalAlerta): boolean {
  if (local.ibge && aviso.geocodes?.split(',').includes(local.ibge)) return true;
  return Boolean(local.coords && pontoNaArea(local.coords.lat, local.coords.lng, aviso.poligono));
}

/** Com `agora`, tira os alertas que já terminaram (importante quando a lista guardada é antiga). */
export function alertasDoLocal(resposta: RespostaInmet, local: LocalAlerta, agora?: Date): AlertaOficial[] {
  const vistos = new Set<string>();
  const terminou = (fim: string) => {
    if (!agora) return false;
    const t = new Date(fim.trim().replace(' ', 'T')).getTime();
    return Number.isFinite(t) && t < agora.getTime();
  };
  return [...(resposta.hoje ?? []), ...(resposta.futuro ?? [])]
    .filter((a) => !a.encerrado && !terminou(a.fim) && valeParaOLocal(a, local))
    .map(
      (a): AlertaOficial => ({
        id: String(a.id_aviso ?? a.id),
        evento: a.descricao,
        severidade: a.severidade,
        nivel: a.severidade === 'Perigo Potencial' ? 'atencao' : 'perigo',
        inicio: a.inicio,
        fim: a.fim,
        riscos: a.riscos ?? [],
        instrucoes: a.instrucoes ?? [],
        guia: guiaDoEvento(a.descricao),
      }),
    )
    .filter((a) => (vistos.has(a.id) ? false : (vistos.add(a.id), true)))
    .sort((a, b) => Number(b.nivel === 'perigo') - Number(a.nivel === 'perigo') || a.inicio.localeCompare(b.inicio));
}

export function periodoDoAlerta(inicio: string, fim: string): string {
  const curto = (t: string) => {
    const [data, hora] = t.trim().split(' ');
    const [, mes, dia] = data?.split('-') ?? [];
    if (!dia || !mes) return t;
    return `${dia}/${mes} às ${hora?.slice(0, 5) ?? ''}`.trim();
  };
  return `De ${curto(inicio)} até ${curto(fim)}`;
}

export type SituacaoInmet = { estado: 'carregando' | 'pronto' | 'offline'; resposta: RespostaInmet | null; buscadoEm: number | null };

interface Cache {
  buscadoEm: number;
  resposta: RespostaInmet;
}

function lerCache(): Cache | null {
  try {
    const bruto = localStorage.getItem(CHAVE_CACHE);
    return bruto ? (JSON.parse(bruto) as Cache) : null;
  } catch {
    return null;
  }
}

const recente = (c: Cache | null) => Boolean(c && Date.now() - c.buscadoEm < VALIDADE_MS);
const guardado = typeof localStorage === 'undefined' ? null : lerCache();
let situacao: SituacaoInmet = { estado: recente(guardado) ? 'pronto' : 'carregando', resposta: guardado?.resposta ?? null, buscadoEm: guardado?.buscadoEm ?? null };
let buscando = false;
const ouvintes = new Set<() => void>();

function definir(nova: SituacaoInmet) {
  situacao = nova;
  ouvintes.forEach((o) => o());
}

aoApagarTudo(() => {
  buscando = false;
  definir({ estado: 'carregando', resposta: null, buscadoEm: null });
});

export async function buscarAlertasOficiais(fetcher: typeof fetch = fetch): Promise<RespostaInmet> {
  const resp = await fetcher(URL_INMET);
  if (!resp.ok) throw new Error('inmet');
  return (await resp.json()) as RespostaInmet;
}

async function carregar(forcar = false) {
  if (buscando || (!forcar && recente(lerCache()))) return;
  buscando = true;
  try {
    const resposta = await buscarAlertasOficiais();
    const buscadoEm = Date.now();
    semFalhar(() => localStorage.setItem(CHAVE_CACHE, JSON.stringify({ buscadoEm, resposta })));
    definir({ estado: 'pronto', resposta, buscadoEm });
  } catch {
    definir({ estado: 'offline', resposta: situacao.resposta, buscadoEm: situacao.buscadoEm });
  } finally {
    buscando = false;
  }
}

export function useAlertasOficiais(local: LocalAlerta | null): { estado: SituacaoInmet['estado']; alertas: AlertaOficial[]; buscadoEm: number | null } {
  const s = useSyncExternalStore(
    (o) => {
      ouvintes.add(o);
      return () => ouvintes.delete(o);
    },
    () => situacao,
    () => situacao,
  );
  const ativo = Boolean(local);
  useEffect(() => {
    if (!ativo) return;
    void carregar();
    const voltou = () => void carregar(true);
    window.addEventListener('online', voltou);
    return () => window.removeEventListener('online', voltou);
  }, [ativo]);
  return { estado: s.estado, alertas: s.resposta && local ? alertasDoLocal(s.resposta, local, new Date()) : [], buscadoEm: s.buscadoEm };
}
