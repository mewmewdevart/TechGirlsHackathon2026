import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

/** Um bloco cinza do skeleton. Use classes de tamanho (h-4 w-24…) para imitar o conteúdo que vai chegar. */
export function Osso({ className, claro }: { className?: string; claro?: boolean }) {
  // Arredonda pouco por padrão; se a classe pedir outro arredondamento (rounded-full…), vale o dela.
  const arredondado = /\brounded-/.test(className ?? '');
  return <span aria-hidden className={cx('esqueleto block', !arredondado && 'rounded-md', claro && 'esqueleto-claro', className)} />;
}

/**
 * Área de carregamento: mostra os blocos cinza e avisa o leitor de tela com uma frase.
 * O texto fica escondido da tela; quem vê, vê o skeleton.
 */
export function Carregando({ texto, className, children }: { texto: string; className?: string; children: ReactNode }) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{texto}</span>
      {children}
    </div>
  );
}
