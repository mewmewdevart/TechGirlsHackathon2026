import { useSyncExternalStore } from 'react';
import { tocarSomNotificacao } from './som';
import { somNotificacoesAtivo } from './store';

export type TipoToast = 'sucesso' | 'info' | 'erro';

export interface Toast {
  id: number;
  texto: string;
  tipo: TipoToast;
  acao?: { rotulo: string; fn: () => void };
}

let fila: Toast[] = [];
let proximoId = 1;
const ouvintes = new Set<() => void>();
const emitir = () => ouvintes.forEach((o) => o());

const timers = new Map<number, { restante: number; inicio: number; handle?: number }>();

function agendar(id: number, ms: number) {
  timers.set(id, { restante: ms, inicio: Date.now(), handle: window.setTimeout(() => fecharToast(id), ms) });
}

export function fecharToast(id: number) {
  const t = timers.get(id);
  if (t?.handle !== undefined) window.clearTimeout(t.handle);
  timers.delete(id);
  fila = fila.filter((x) => x.id !== id);
  emitir();
}

export function pausarToast(id: number) {
  const t = timers.get(id);
  if (!t || t.handle === undefined) return;
  window.clearTimeout(t.handle);
  t.restante -= Date.now() - t.inicio;
  t.handle = undefined;
}

export function retomarToast(id: number) {
  const t = timers.get(id);
  if (!t || t.handle !== undefined) return;
  t.inicio = Date.now();
  t.restante = Math.max(t.restante, 2000);
  t.handle = window.setTimeout(() => fecharToast(id), t.restante);
}

export function avisar(texto: string, opcoes: { tipo?: TipoToast; acao?: Toast['acao']; duracao?: number } = {}) {
  const t: Toast = { id: proximoId++, texto, tipo: opcoes.tipo ?? 'sucesso', acao: opcoes.acao };
  if (fila.length >= 2) {
    const sai = fila.find((x) => timers.get(x.id)?.handle !== undefined) ?? fila[0];
    const timer = timers.get(sai.id);
    if (timer?.handle !== undefined) window.clearTimeout(timer.handle);
    timers.delete(sai.id);
    fila = fila.filter((x) => x.id !== sai.id);
  }
  fila = [...fila, t];
  emitir();
  if (somNotificacoesAtivo()) tocarSomNotificacao(t.tipo);
  agendar(t.id, opcoes.duracao ?? (t.acao ? 10000 : 4000));
}

export function useToasts(): Toast[] {
  return useSyncExternalStore(
    (o) => {
      ouvintes.add(o);
      return () => ouvintes.delete(o);
    },
    () => fila,
    () => fila,
  );
}
