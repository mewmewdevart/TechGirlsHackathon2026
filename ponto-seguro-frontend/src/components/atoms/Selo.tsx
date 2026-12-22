import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type TomSelo = 'feito' | 'atrasado' | 'semana' | 'depois' | 'mar' | 'pessego' | 'perigo';

const TONS: Record<TomSelo, string> = {
  feito: 'bg-mato-suave text-mato',
  atrasado: 'bg-perigo-suave text-perigo-forte',
  semana: 'bg-alerta-suave text-alerta',
  depois: 'bg-areia-2 text-tinta-2',
  mar: 'bg-mar-suave text-mar-forte',
  pessego: 'bg-pessego text-noite',
  perigo: 'bg-perigo text-white',
};

export function Selo({ tom = 'depois', className, children }: { tom?: TomSelo; className?: string; children: ReactNode }) {
  return (
    <span className={cx('inline-flex max-w-full shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs leading-tight font-bold', TONS[tom], className)}>
      {children}
    </span>
  );
}
