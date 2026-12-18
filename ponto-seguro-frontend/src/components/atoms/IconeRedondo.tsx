import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export function IconeRedondo({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cx('grid flex-none place-items-center rounded-full', className)}>{children}</span>;
}
