import { ChevronRight, type LucideIcon } from 'lucide-react';
import { cx } from '../../lib/cx';
import { href } from '../../lib/router';
import { BarraProgresso } from '../atoms/BarraProgresso';
import { IconeRedondo } from '../atoms/IconeRedondo';

export function BotaoStatus({ rota, icone: Icone, cor, titulo, detalhe, valor }: {
  rota: string;
  icone: LucideIcon;
  cor: string;
  titulo: string;
  detalhe: string;
  valor: number;
}) {
  return (
    <a
      href={href(rota)}
      className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3.5 gap-y-2 rounded-cartao border border-borda/80 bg-white p-4 text-tinta no-underline shadow-cartao transition hover:border-mar-borda hover:shadow-cartao-alto sm:grid-cols-[auto_1fr_8rem_auto]"
    >
      <IconeRedondo className={cx('size-12 rounded-md', cor)}>
        <Icone aria-hidden size={24} />
      </IconeRedondo>
      <span className="flex min-w-0 flex-col">
        <strong>{titulo}</strong>
        <span className="text-sm text-tinta-2">{detalhe}</span>
      </span>
      <span className="col-span-full row-start-2 flex items-center gap-2.5 sm:col-span-1 sm:col-start-3 sm:row-start-1" role="img" aria-label={`${valor}% pronto`}>
        <BarraProgresso valor={valor} className="flex-1" />
        <span className={cx('text-sm font-bold', valor === 100 ? 'text-mato' : 'text-tinta-2')}>{valor === 100 ? 'Pronto!' : `${valor}%`}</span>
      </span>
      <ChevronRight aria-hidden className="col-start-3 row-start-1 text-tinta-3 sm:col-start-4" />
    </a>
  );
}
