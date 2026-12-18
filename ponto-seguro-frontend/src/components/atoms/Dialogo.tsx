import type { DialogHTMLAttributes, Ref } from 'react';
import { cx } from '../../lib/cx';

const LADOS = {
  centro: 'm-auto w-[min(92vw,28rem)] rounded-cartao p-6',
  esquerda: 'my-0 mr-auto ml-0 h-dvh max-h-none w-[min(92vw,26rem)] rounded-r-cartao',
  direita: 'my-0 mr-0 ml-auto h-dvh max-h-none w-[min(92vw,26rem)] rounded-l-cartao',
};

export function Dialogo({ ref, lado = 'centro', className, onClick, ...resto }: {
  ref: Ref<HTMLDialogElement>;
  lado?: keyof typeof LADOS;
} & DialogHTMLAttributes<HTMLDialogElement>) {
  return (
    <dialog
      ref={ref}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
        onClick?.(e);
      }}
      className={cx('max-w-none bg-white text-tinta shadow-flutuante open:animate-entrar', LADOS[lado], className)}
      {...resto}
    />
  );
}
