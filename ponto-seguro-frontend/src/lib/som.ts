import { semFalhar } from './seguro';

export type TipoSom = 'sucesso' | 'info' | 'erro';

interface Nota {
  freq: number;
  atraso: number;
  duracao: number;
  tipo: OscillatorType;
  volume: number;
}

const NOTAS: Record<TipoSom, Nota[]> = {
  sucesso: [
    { freq: 523.25, atraso: 0, duracao: 0.14, tipo: 'sine', volume: 0.1 },
    { freq: 659.25, atraso: 0.09, duracao: 0.2, tipo: 'sine', volume: 0.11 },
  ],
  info: [
    { freq: 587.33, atraso: 0, duracao: 0.18, tipo: 'sine', volume: 0.09 },
  ],
  erro: [
    { freq: 349.23, atraso: 0, duracao: 0.14, tipo: 'triangle', volume: 0.08 },
    { freq: 293.66, atraso: 0.11, duracao: 0.2, tipo: 'triangle', volume: 0.08 },
  ],
};

let contexto: AudioContext | null = null;

function obterContexto(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (contexto) return contexto;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  contexto = new Ctor();
  return contexto;
}

function executarNotas(ctx: AudioContext, tipo: TipoSom) {
  const agora = ctx.currentTime;
  for (const nota of NOTAS[tipo]) {
    const osc = ctx.createOscillator();
    const ganho = ctx.createGain();
    const inicio = agora + nota.atraso;
    const fim = inicio + nota.duracao;

    osc.type = nota.tipo;
    osc.frequency.setValueAtTime(nota.freq, inicio);

    ganho.gain.setValueAtTime(0.0001, inicio);
    ganho.gain.linearRampToValueAtTime(nota.volume, inicio + 0.015);
    ganho.gain.exponentialRampToValueAtTime(0.0001, fim);

    osc.connect(ganho);
    ganho.connect(ctx.destination);
    osc.start(inicio);
    osc.stop(fim + 0.02);
  }
}

/** Toca um aviso sonoro suave e curto usando Web Audio API (funciona offline, sem arquivos externos). */
export function tocarSomNotificacao(tipo: TipoSom = 'sucesso') {
  semFalhar(() => {
    const ctx = obterContexto();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => executarNotas(ctx, tipo)).catch(() => {});
      return;
    }
    executarNotas(ctx, tipo);
  });
}
