import { useSyncExternalStore } from 'react';
import type { Estado, PlanoFamiliar, Preferencias } from './types';
import { semFalhar } from './seguro';
import { criarOuvintes } from './ouvintes';
import { esquecerLidos } from './avisosLidos';
import { LEITURA_PADRAO, normalizarLeitura } from './leitura';

const CHAVE = 'meu-ponto-seguro:v1';

export const PLANO_VAZIO: PlanoFamiliar = {
  contatos: [],
  pontoPerto: '',
  pontoLonge: '',
  rotaSaida: '',
  responsabilidades: [],
  observacoes: '',
};

export const ESTADO_INICIAL: Estado = {
  versao: 2,
  perfil: null,
  tarefasFeitas: {},
  kitTenho: {},
  plano: PLANO_VAZIO,
  preferencias: LEITURA_PADRAO,
  missao: null,
};

export function normalizar(bruto: unknown): Estado {
  if (!bruto || typeof bruto !== 'object') return ESTADO_INICIAL;
  const salvo = bruto as Partial<Estado>;
  const perfil = salvo.perfil;
  const perfilValido =
    perfil && typeof perfil === 'object' && perfil.endereco && typeof perfil.endereco.cidade === 'string' && Number(perfil.pessoas) >= 1;
  return {
    ...ESTADO_INICIAL,
    tarefasFeitas: salvo.tarefasFeitas && typeof salvo.tarefasFeitas === 'object' ? salvo.tarefasFeitas : {},
    kitTenho: salvo.kitTenho && typeof salvo.kitTenho === 'object' ? salvo.kitTenho : {},
    missao: salvo.missao ?? null,
    perfil: perfilValido ? perfil : null,
    plano: { ...PLANO_VAZIO, ...salvo.plano },
    preferencias: normalizarLeitura(salvo.preferencias),
  };
}

function carregar(): Estado {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? normalizar(JSON.parse(bruto)) : ESTADO_INICIAL;
  } catch {
    return ESTADO_INICIAL;
  }
}

let estado: Estado = typeof localStorage === 'undefined' ? ESTADO_INICIAL : carregar();
const ouvintes = criarOuvintes();
const limpezas = new Set<() => void>();

export function aoApagarTudo(fn: () => void) {
  limpezas.add(fn);
}

function salvar() {
  semFalhar(() => localStorage.setItem(CHAVE, JSON.stringify(estado)));
}

export function atualizar(fn: (e: Estado) => Estado) {
  estado = fn(estado);
  salvar();
  ouvintes.avisar();
}

export function apagarTudo() {
  estado = ESTADO_INICIAL;
  semFalhar(() => {
    // Apaga o plano e também os dados guardados do tempo e dos alertas (todas as chaves do app).
    const chaves = Object.keys(localStorage).filter((k) => k === CHAVE || k.startsWith('meu-ponto-seguro:'));
    chaves.forEach((k) => localStorage.removeItem(k));
  });
  esquecerLidos();
  limpezas.forEach((fn) => fn());
  ouvintes.avisar();
}

export async function pedirArmazenamentoFixo(): Promise<boolean> {
  try {
    if (!navigator.storage?.persist) return false;
    if (await navigator.storage.persisted()) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export function exportarCopia(e: Estado = estado): string {
  return JSON.stringify({ app: 'meu-ponto-seguro', salvoEm: new Date().toISOString(), estado: e }, null, 2);
}

export function importarCopia(texto: string): boolean {
  try {
    const dados = JSON.parse(texto) as { app?: string; estado?: unknown };
    if (dados.app !== 'meu-ponto-seguro') return false;
    const novo = normalizar(dados.estado);
    if (!novo.perfil) return false;
    // Os ajustes de leitura são de quem usa este aparelho: a cópia não troca o tamanho da letra nem o contraste.
    atualizar((e) => ({ ...novo, preferencias: e.preferencias }));
    return true;
  } catch {
    return false;
  }
}

function inscrever(o: () => void) {
  const cancelar = ouvintes.assinar(o);
  const aoMudar = (ev: StorageEvent) => {
    if (ev.key === CHAVE) {
      estado = carregar();
      o();
    }
  };
  window.addEventListener('storage', aoMudar);
  return () => {
    cancelar();
    window.removeEventListener('storage', aoMudar);
  };
}

export function somNotificacoesAtivo(): boolean {
  return estado.preferencias.somNotificacoes;
}

export function useEstado(): Estado {
  return useSyncExternalStore(inscrever, () => estado, () => estado);
}

export const acoes = {
  /** Marca o passo como feito numa data (ou desmarca, sem data). Serve para refazer passos que se repetem. */
  definirTarefa(id: string, quando?: string) {
    atualizar((e) => {
      const feitas = { ...e.tarefasFeitas };
      if (quando) feitas[id] = quando;
      else delete feitas[id];
      return { ...e, tarefasFeitas: feitas };
    });
  },
  alternarKit(id: string) {
    atualizar((e) => ({ ...e, kitTenho: { ...e.kitTenho, [id]: !e.kitTenho[id] } }));
  },
  salvarPlano(plano: PlanoFamiliar) {
    atualizar((e) => ({ ...e, plano }));
  },
  definirMissao(semana: string, tarefaId: string) {
    atualizar((e) => ({ ...e, missao: { semana, tarefaId } }));
  },
  definirLeitura(mudanca: Partial<Preferencias>) {
    atualizar((e) => ({ ...e, preferencias: { ...e.preferencias, ...mudanca } }));
  },
  definirSomNotificacoes(somNotificacoes: boolean) {
    atualizar((e) => ({ ...e, preferencias: { ...e.preferencias, somNotificacoes } }));
  },
  restaurarLeitura() {
    atualizar((e) => ({ ...e, preferencias: { ...LEITURA_PADRAO, somNotificacoes: e.preferencias.somNotificacoes } }));
  },
};
