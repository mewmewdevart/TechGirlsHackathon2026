import { useSyncExternalStore } from 'react';
import { avisar } from './toast';

export const falaSuportada = typeof window !== 'undefined' && 'speechSynthesis' in window;

let falandoId: string | null = null;
const ouvintes = new Set<() => void>();
const notificar = () => ouvintes.forEach((f) => f());

function vozPortugues(): SpeechSynthesisVoice | undefined {
  const vozes = window.speechSynthesis.getVoices();
  return vozes.find((v) => v.lang === 'pt-BR') ?? vozes.find((v) => v.lang.startsWith('pt'));
}

export function pararDeFalar() {
  if (!falaSuportada) return;
  window.speechSynthesis.cancel();
  falandoId = null;
  notificar();
}

export function falar(texto: string, id = 'geral') {
  if (!falaSuportada) return;
  window.speechSynthesis.cancel();
  const frase = new SpeechSynthesisUtterance(texto.replace(/\s+/g, ' ').trim());
  frase.lang = 'pt-BR';
  frase.rate = 0.92;
  const voz = vozPortugues();
  if (voz) frase.voice = voz;
  const terminar = () => {
    if (falandoId === id) {
      falandoId = null;
      notificar();
    }
  };
  frase.onend = terminar;
  frase.onerror = (e) => {
    terminar();
    if (e.error !== 'canceled' && e.error !== 'interrupted') {
      avisar('Não deu para ler em voz alta. Veja se o aparelho tem voz em português.', { tipo: 'erro' });
    }
  };
  falandoId = id;
  notificar();
  window.speechSynthesis.speak(frase);
}

export function estaFalando(id: string) {
  return falandoId === id;
}

export function useFalando(id: string) {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => falandoId === id,
    () => false,
  );
}
