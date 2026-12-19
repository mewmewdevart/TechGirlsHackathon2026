import type { ReactNode } from 'react';

export function BlocoPergunta({ numero, titulo, children }: { numero: number; titulo: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-3.5 rounded-cartao border border-borda/80 bg-white p-4 shadow-cartao sm:p-5">
      <legend className="float-left mb-1 flex w-full items-center gap-2.5 text-lg font-bold">
        <span aria-hidden className="grid size-8 flex-none place-items-center rounded-full bg-mar text-sm text-white">{numero}</span>
        {titulo}
      </legend>
      {children}
    </fieldset>
  );
}
