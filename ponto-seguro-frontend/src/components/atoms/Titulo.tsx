import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export function TituloSecao({ className, ...resto }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cx('mb-3 flex items-center gap-2 text-lg font-bold text-tinta', className)} {...resto} />;
}
