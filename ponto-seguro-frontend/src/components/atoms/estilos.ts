import { cx } from '../../lib/cx';

export type VarianteBotao = 'primario' | 'secundario' | 'fantasma' | 'escuro' | 'perigo' | 'claro' | 'tracejado';
export type TamanhoBotao = 'pequeno' | 'medio' | 'grande';

const VARIANTES: Record<VarianteBotao, string> = {
  primario: 'bg-mar text-white shadow-cartao hover:bg-mar-forte',
  secundario: 'bg-white text-mar-forte ring-2 ring-inset ring-mar-borda hover:bg-mar-suave',
  fantasma: 'bg-transparent text-tinta-2 hover:bg-areia-2',
  escuro: 'bg-noite text-white hover:bg-noite-forte',
  perigo: 'bg-perigo text-white shadow-cartao hover:bg-perigo-forte',
  claro: 'bg-white/90 text-tinta shadow-cartao hover:bg-white',
  tracejado: 'w-full border-2 border-dashed border-borda-forte bg-transparent text-mar-forte hover:border-mar hover:bg-mar-suave',
};

const TAMANHOS: Record<TamanhoBotao, string> = {
  pequeno: 'min-h-10 px-4 text-sm',
  medio: 'min-h-12 px-5',
  grande: 'min-h-14 px-6 text-lg',
};

export function classesBotao(variante: VarianteBotao = 'primario', tamanho: TamanhoBotao = 'medio', extra?: string) {
  return cx(
    'inline-flex items-center justify-center gap-2 rounded-full font-bold no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-55',
    VARIANTES[variante],
    TAMANHOS[tamanho],
    extra,
  );
}

export const classesCampo =
  'min-h-12 w-full rounded-campo border-2 border-borda-forte bg-white px-3.5 py-2.5 text-base text-tinta placeholder:text-tinta-3 focus-visible:border-mar';

export const classesLink = 'font-bold text-mar-forte underline decoration-2 underline-offset-3 hover:text-mar';
