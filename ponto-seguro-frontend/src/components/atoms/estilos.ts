import { cx } from '../../lib/cx';

export type VarianteBotao =
  | 'primario'
  | 'secundario'
  | 'suave'
  | 'fantasma'
  | 'escuro'
  | 'perigo'
  | 'perigoSuave'
  | 'sucesso'
  | 'claro'
  | 'tracejado';
export type TamanhoBotao = 'pequeno' | 'medio' | 'grande';

const VARIANTES: Record<VarianteBotao, string> = {
  primario: 'bg-mar text-white shadow-cartao hover:bg-mar-forte',
  secundario: 'border border-mar-borda bg-white text-mar-forte shadow-cartao hover:border-mar hover:bg-mar-suave hover:shadow-cartao-alto',
  suave: 'bg-mar-suave text-mar-forte hover:bg-mar-borda/60',
  fantasma: 'bg-transparent text-tinta-2 hover:bg-areia-2',
  escuro: 'bg-noite text-white shadow-cartao hover:bg-noite-forte',
  perigo: 'bg-perigo text-white shadow-cartao hover:bg-perigo-forte',
  perigoSuave: 'bg-perigo-suave text-perigo-forte hover:bg-perigo hover:text-white',
  sucesso: 'bg-mato text-white shadow-cartao hover:brightness-95',
  claro: 'border border-borda/80 bg-white/90 text-tinta shadow-cartao hover:bg-white',
  tracejado: 'w-full border-2 border-dashed border-borda-forte bg-transparent text-mar-forte hover:border-mar hover:bg-mar-suave',
};

const TAMANHOS: Record<TamanhoBotao, string> = {
  pequeno: 'min-h-10 px-4 text-sm',
  medio: 'min-h-12 px-5',
  grande: 'min-h-14 px-6 text-lg',
};

export function classesBotao(variante: VarianteBotao = 'primario', tamanho: TamanhoBotao = 'medio', extra?: string) {
  return cx(
    'inline-flex items-center justify-center gap-2 rounded-full font-bold no-underline transition-[color,background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100',
    VARIANTES[variante],
    TAMANHOS[tamanho],
    extra,
  );
}

export const classesCampo =
  'min-h-12 w-full rounded-campo border-2 border-borda-forte bg-white px-3.5 py-2.5 text-base text-tinta placeholder:text-tinta-3 focus-visible:border-mar';
