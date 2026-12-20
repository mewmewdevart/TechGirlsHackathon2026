import { useSyncExternalStore } from 'react';
import { semFalhar } from './seguro';

/** Avisos que a pessoa já viu na página de avisos. O número no sino conta só os que ainda não foram vistos. */
const CHAVE = 'meu-ponto-seguro:avisos-lidos';
const LIMITE = 200;

function ler(): string[] {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const lista = bruto ? (JSON.parse(bruto) as unknown) : [];
    return Array.isArray(lista) ? lista.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

let lidos: string[] = typeof localStorage === 'undefined' ? [] : ler();
const ouvintes = new Set<() => void>();

export function marcarComoLidos(ids: string[]) {
  const novos = ids.filter((id) => !lidos.includes(id));
  if (!novos.length) return;
  lidos = [...lidos, ...novos].slice(-LIMITE);
  semFalhar(() => localStorage.setItem(CHAVE, JSON.stringify(lidos)));
  ouvintes.forEach((o) => o());
}

export function contarNaoLidos(ids: string[], vistos: readonly string[] = lidos): number {
  return ids.filter((id) => !vistos.includes(id)).length;
}

export function useAvisosLidos(): readonly string[] {
  return useSyncExternalStore(
    (o) => {
      ouvintes.add(o);
      return () => ouvintes.delete(o);
    },
    () => lidos,
    () => lidos,
  );
}

export function esquecerLidos() {
  lidos = [];
  ouvintes.forEach((o) => o());
}
