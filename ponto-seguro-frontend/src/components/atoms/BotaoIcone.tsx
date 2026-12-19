import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx';

type Tom = 'neutro' | 'topo' | 'perigo';

const TONS: Record<Tom, string> = {
  neutro: 'text-tinta-2 hover:bg-areia-2',
  topo: 'border border-borda/80 bg-white text-tinta shadow-cartao hover:border-mar-borda hover:bg-mar-suave/50 hover:shadow-cartao-alto aria-[current=page]:border-mar aria-[current=page]:bg-mar aria-[current=page]:text-white',
  perigo: 'text-perigo hover:bg-perigo-suave',
};

const base = 'relative inline-grid size-11 flex-none place-items-center rounded-full transition disabled:opacity-40';

interface Comum {
  rotulo: string;
  tom?: Tom;
  children: ReactNode;
}

export function BotaoIcone({ rotulo, tom = 'neutro', className, children, type = 'button', ...resto }: Comum & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} aria-label={rotulo} title={rotulo} className={cx(base, TONS[tom], className)} {...resto}>
      {children}
    </button>
  );
}

export function LinkIcone({ rotulo, tom = 'neutro', className, children, ...resto }: Comum & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a aria-label={rotulo} title={rotulo} className={cx(base, TONS[tom], className)} {...resto}>
      {children}
    </a>
  );
}
