import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

const TONS = { normal: 'border-mar', atencao: 'border-dourado bg-pessego-suave', ok: 'border-mato bg-mato-suave' };

export function Instrucao({ tom = 'normal', children }: { tom?: keyof typeof TONS; children: ReactNode }) {
  return <p className={cx('rounded-r-2xl  bg-white px-4 py-3 text-tinta-2 [&_strong]:text-tinta', TONS[tom])}>{children}</p>;
}
