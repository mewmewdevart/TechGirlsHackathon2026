import type { InputHTMLAttributes, LabelHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { classesCampo } from './estilos';

export function Rotulo({ className, ...resto }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cx('text-sm font-bold text-tinta', className)} {...resto} />;
}

export function Entrada({ className, ...resto }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(classesCampo, 'aria-invalid:border-perigo', className)} {...resto} />;
}

export function Selecao({ className, ...resto }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cx(classesCampo, 'appearance-auto aria-invalid:border-perigo', className)} {...resto} />;
}

export function AreaTexto({ className, ...resto }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(classesCampo, 'resize-y leading-snug', className)} {...resto} />;
}
