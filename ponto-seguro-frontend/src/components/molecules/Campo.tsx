import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Rotulo } from '../atoms/Campos';

export function Campo({ id, rotulo, opcional, ajuda, className, children }: {
  id: string;
  rotulo: ReactNode;
  opcional?: boolean;
  ajuda?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx('flex min-w-0 flex-col gap-1.5', className)}>
      <Rotulo htmlFor={id}>
        {rotulo} {opcional && <span className="font-normal text-tinta-3">(opcional)</span>}
      </Rotulo>
      {children}
      {ajuda && <p className="text-sm text-tinta-2">{ajuda}</p>}
    </div>
  );
}
