import type { ReactNode } from 'react';
import { useTituloPagina } from '../../lib/hooks';
import { Voltar } from '../molecules/Voltar';

export function ModeloPagina({ titulo, subtitulo, acoes, voltar, ilustracao, children }: {
  titulo: string;
  subtitulo?: ReactNode;
  acoes?: ReactNode;
  voltar?: string;
  ilustracao?: ReactNode;
  children: ReactNode;
}) {
  useTituloPagina(titulo);
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5">
      {voltar && (
        <div className="-mb-2">
          <Voltar padrao={voltar} />
        </div>
      )}
      <header className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1 basis-64">
          <h1 tabIndex={-1} className="text-[clamp(1.6rem,5vw,2.1rem)] outline-none">{titulo}</h1>
          {subtitulo && <p className="mt-1.5 text-lg text-tinta-2 [&_a]:inline-block [&_a]:min-h-8 [&_a]:font-bold [&_a]:text-mar-forte [&_a]:underline">{subtitulo}</p>}
        </div>
        {acoes && <div className="flex flex-wrap items-center gap-2 print:hidden">{acoes}</div>}
        {ilustracao}
      </header>
      {children}
    </div>
  );
}
