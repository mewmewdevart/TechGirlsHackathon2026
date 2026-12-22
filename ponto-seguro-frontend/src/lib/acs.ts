import { NOME_MEMBRO } from './format';
import { regiaoDaUf } from './local';
import type { Endereco, MembroTipo, Perfil } from './types';

/**
 * Modo Agente Comunitário de Saúde (ACS).
 *
 * O agente monta a ficha de uma família da área dele e passa para ela por QR Code ou link.
 * A ficha leva só o que o plano precisa: lugar, quantas pessoas, quem precisa de cuidado e se a casa
 * fica em área de risco. Nunca leva nome, telefone nem número da casa. O código vai depois do "#",
 * parte do link que o navegador não manda para nenhum servidor.
 */
export interface FichaFamilia {
  endereco: Endereco;
  pessoas: number;
  membros: Partial<Record<MembroTipo, number>>;
  areaDeRisco: Perfil['areaDeRisco'];
}

const VERSAO = 1;
const MEMBROS_VALIDOS: MembroTipo[] = ['idoso', 'crianca', 'bebe', 'gestante', 'cronico', 'pcd', 'pet'];
const AREAS: Perfil['areaDeRisco'][] = ['sim', 'nao', 'nao-sei'];
const LIMITE_PESSOAS = 20;

function paraBase64Url(texto: string): string {
  const bytes = new TextEncoder().encode(texto);
  let binario = '';
  bytes.forEach((b) => (binario += String.fromCharCode(b)));
  return btoa(binario).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function deBase64Url(codigo: string): string {
  const b64 = codigo.replace(/-/g, '+').replace(/_/g, '/');
  const binario = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(binario, (c) => c.charCodeAt(0)));
}

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function codificarFicha(f: FichaFamilia): string {
  const m = Object.fromEntries(Object.entries(f.membros).filter(([, n]) => (n ?? 0) > 0));
  return paraBase64Url(
    JSON.stringify({
      v: VERSAO,
      e: f.endereco.cep,
      b: f.endereco.bairro,
      c: f.endereco.cidade,
      u: f.endereco.uf,
      p: f.pessoas,
      m,
      r: f.areaDeRisco,
    }),
  );
}

/** Lê o código do QR. Qualquer coisa estranha vira `null`: o app nunca salva dado quebrado. */
export function decodificarFicha(codigo: string): FichaFamilia | null {
  try {
    const d = JSON.parse(deBase64Url(codigo)) as Record<string, unknown>;
    if (d.v !== VERSAO) return null;
    const uf = texto(d.u, 2).toUpperCase();
    const cidade = texto(d.c, 80);
    if (!cidade || !regiaoDaUf(uf)) return null;
    const pessoas = Math.round(Number(d.p));
    if (!Number.isFinite(pessoas) || pessoas < 1 || pessoas > LIMITE_PESSOAS) return null;
    const area = AREAS.find((a) => a === d.r);
    if (!area) return null;
    const membros: Partial<Record<MembroTipo, number>> = {};
    if (d.m && typeof d.m === 'object') {
      for (const [tipo, n] of Object.entries(d.m as Record<string, unknown>)) {
        const qtd = Math.round(Number(n));
        if (MEMBROS_VALIDOS.includes(tipo as MembroTipo) && qtd >= 1 && qtd <= LIMITE_PESSOAS) membros[tipo as MembroTipo] = qtd;
      }
    }
    const cep = texto(d.e, 8).replace(/\D/g, '');
    return {
      endereco: { cep: cep.length === 8 ? cep : '', rua: '', bairro: texto(d.b, 80), cidade, uf },
      pessoas,
      membros,
      areaDeRisco: area,
    };
  } catch {
    return null;
  }
}

export function perfilDaFicha(f: FichaFamilia, criadoEm = new Date().toISOString()): Perfil {
  return {
    endereco: f.endereco,
    regiao: regiaoDaUf(f.endereco.uf)!,
    pessoas: f.pessoas,
    membros: f.membros,
    areaDeRisco: f.areaDeRisco,
    criadoEm,
  };
}

export type NivelPrioridade = 'alta' | 'media' | 'comum';

export interface Prioridade {
  nivel: NivelPrioridade;
  motivos: string[];
}

/**
 * Quem o agente visita primeiro quando chega um alerta. Soma pontos por quem precisa de ajuda para
 * sair ou adoece mais rápido, e pela casa em área de risco. Não é nota de saúde: é ordem de visita.
 */
export function prioridadeVisita(f: FichaFamilia): Prioridade {
  const n = (t: MembroTipo) => f.membros[t] ?? 0;
  const motivos: string[] = [];
  let pontos = 0;
  const somar = (p: number, motivo: string) => {
    pontos += p;
    motivos.push(motivo);
  };
  if (f.areaDeRisco === 'sim') somar(3, 'Casa em área de risco');
  if (n('pcd')) somar(3, `${NOME_MEMBRO.pcd.singular} ou acamada: precisa de ajuda para sair`);
  if (n('idoso') && f.pessoas === 1) somar(3, 'Pessoa idosa que mora sozinha');
  else if (n('idoso')) somar(2, n('idoso') === 1 ? 'Pessoa idosa na casa' : `${n('idoso')} pessoas idosas na casa`);
  if (n('bebe')) somar(2, n('bebe') === 1 ? 'Bebê na casa' : `${n('bebe')} bebês na casa`);
  if (n('gestante')) somar(2, 'Grávida na casa');
  if (n('cronico')) somar(1, 'Remédio de uso diário: não pode faltar');
  if (f.areaDeRisco === 'nao-sei') somar(1, 'Não sabe se a casa fica em área de risco');
  const nivel: NivelPrioridade = pontos >= 4 ? 'alta' : pontos >= 2 ? 'media' : 'comum';
  return { nivel, motivos };
}

export const ROTULO_PRIORIDADE: Record<NivelPrioridade, string> = {
  alta: 'Prioridade alta',
  media: 'Prioridade média',
  comum: 'Prioridade comum',
};

/** Link completo que o QR Code abre no celular da família. */
export function linkDaFicha(codigo: string, base = typeof location === 'undefined' ? '' : `${location.origin}${location.pathname}`): string {
  return `${base}#/receber/${codigo}`;
}
