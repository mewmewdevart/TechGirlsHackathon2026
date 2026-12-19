import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

const TONS = {
  normal: 'border-borda/80 bg-white',
  atencao: 'border-dourado/40 bg-pessego-suave',
  ok: 'border-mato/30 bg-mato-suave',
};

export function Instrucao({ tom = 'normal', children }: { tom?: keyof typeof TONS; children: ReactNode }) {
  return <p className={cx('rounded-cartao border px-4 py-3 text-tinta-2 shadow-cartao [&_strong]:text-tinta', TONS[tom])}>{children}</p>;
}
