import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cx } from '../../lib/cx';

const ESPACOS = { normal: 'px-5 py-4.5', compacto: 'p-3.5', nenhum: '' };

type Props<T extends ElementType> = {
  as?: T;
  espaco?: keyof typeof ESPACOS;
} & ComponentPropsWithoutRef<T>;

export function Cartao<T extends ElementType = 'div'>({ as, espaco = 'normal', className, ...resto }: Props<T>) {
  const Tag: ElementType = as ?? 'div';
  return <Tag className={cx('rounded-cartao border border-borda/80 bg-white shadow-cartao print:border-borda print:shadow-none', ESPACOS[espaco], className)} {...resto} />;
}
