import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { classesBotao, type TamanhoBotao, type VarianteBotao } from './estilos';

interface Aparencia {
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
}

export function Botao({ variante, tamanho, className, type = 'button', ...resto }: Aparencia & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={classesBotao(variante, tamanho, className)} {...resto} />;
}

export function LinkBotao({ variante, tamanho, className, ...resto }: Aparencia & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={classesBotao(variante, tamanho, className)} {...resto} />;
}
