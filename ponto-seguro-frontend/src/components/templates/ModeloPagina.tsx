import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { useTituloPagina } from '../../lib/hooks';
import { Voltar } from '../molecules/Voltar';

export function ModeloPagina({ titulo, subtitulo, acoes, voltar, ilustracao, largura = 'estreita', children }: {
  titulo: string;
  subtitulo?: ReactNode;
  acoes?: ReactNode;
  voltar?: string;
  ilustracao?: ReactNode;
  largura?: 'estreita' | 'larga';
  children: ReactNode;
}) {
  useTituloPagina(titulo);
  return (
    <div className={cx('mx-auto flex flex-col gap-5', largura === 'estreita' ? 'max-w-3xl' : 'max-w-6xl')}>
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
