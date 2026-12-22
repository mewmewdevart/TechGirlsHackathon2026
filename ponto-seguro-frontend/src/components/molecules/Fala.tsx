import { useRef, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Mascote, type Pose } from '../atoms/Mascote';
import { BotaoOuvir } from './BotaoOuvir';

const TONS = { claro: 'bg-white', sol: 'bg-pessego-suave', menta: 'bg-mato-suave' };

export function Fala({ pose = 'oi', tamanho = 88, titulo, tom = 'claro', acao, children }: {
  pose?: Pose;
  tamanho?: number;
  titulo?: ReactNode;
  tom?: keyof typeof TONS;
  acao?: ReactNode;
  children?: ReactNode;
}) {
  const conteudo = useRef<HTMLDivElement>(null);
  return (
    <div className="flex items-end gap-1.5">
      <Mascote pose={pose} tamanho={tamanho} />
      <div className={cx('relative grid flex-1 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2 gap-y-1 rounded-cartao rounded-bl-md px-4 py-3 shadow-cartao', TONS[tom])}>
        {/* Ponta do balão apontando para a Capi. Fica fora do fluxo: não muda o tamanho do balão. */}
        <span
          aria-hidden
          className={cx('absolute bottom-3 -left-2.5 h-4 w-3 [filter:drop-shadow(-1px_1px_1px_rgb(81_70_99_/_0.06))]', TONS[tom])}
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
        />
        <div ref={conteudo} className="min-w-0">
          <p className="text-xs font-bold tracking-wide text-mar-forte">A Capi diz:</p>
          {titulo && <p className="font-bold">{titulo}</p>}
          {children && <div className="text-tinta-2 [&_a]:font-bold [&_a]:text-mar-forte [&_a]:underline">{children}</div>}
        </div>
        <span className="-mt-1 -mr-1.5">
          <BotaoOuvir compacto rotulo={typeof titulo === 'string' ? `Ouvir: ${titulo}` : 'Ouvir a Capi'} texto={() => conteudo.current?.innerText ?? ''} />
        </span>
        {acao && <div className="col-span-full">{acao}</div>}
      </div>
    </div>
  );
}
