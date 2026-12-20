import { useEffect, useState } from 'react';

export interface Rolagem {
  /** Há mais conteúdo do que cabe na largura. */
  rola: boolean;
  /** Posição do começo da parte visível, de 0 a 1. */
  inicio: number;
  /** Fração do conteúdo que está visível, de 0 a 1. */
  visivel: number;
  noComeco: boolean;
  noFim: boolean;
}

const PARADO: Rolagem = { rola: false, inicio: 0, visivel: 1, noComeco: true, noFim: true };

/**
 * Acompanha a rolagem horizontal de um elemento, para desenhar um indicador sempre visível.
 * No celular a barra nativa só aparece durante o toque (e o iPhone não deixa estilizá-la).
 */
export function useRolagemHorizontal<T extends HTMLElement>() {
  const [el, ref] = useState<T | null>(null);
  const [rolagem, setRolagem] = useState<Rolagem>(PARADO);

  useEffect(() => {
    if (!el) return;
    const medir = () => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      if (scrollWidth <= clientWidth + 1) {
        setRolagem(PARADO);
        return;
      }
      setRolagem({
        rola: true,
        inicio: scrollLeft / scrollWidth,
        visivel: clientWidth / scrollWidth,
        noComeco: scrollLeft <= 1,
        noFim: scrollLeft + clientWidth >= scrollWidth - 1,
      });
    };
    medir();
    el.addEventListener('scroll', medir, { passive: true });
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    for (const filho of el.children) observador.observe(filho);
    return () => {
      el.removeEventListener('scroll', medir);
      observador.disconnect();
    };
  }, [el]);

  return { ref, rolagem };
}
