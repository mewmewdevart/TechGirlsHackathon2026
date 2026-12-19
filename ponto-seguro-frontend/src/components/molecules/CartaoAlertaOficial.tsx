import { ChevronRight, ExternalLink, Siren } from 'lucide-react';
import { cx } from '../../lib/cx';
import { periodoDoAlerta, URL_PORTAL_INMET, type AlertaOficial } from '../../lib/inmet';
import { href } from '../../lib/router';
import { Selo } from '../atoms/Selo';

export function CartaoAlertaOficial({ alerta }: { alerta: AlertaOficial }) {
  const perigo = alerta.nivel === 'perigo';
  return (
    <article
      aria-label={`Alerta oficial: ${alerta.evento}, ${alerta.severidade}`}
      className={cx('flex flex-col gap-1.5 rounded-md  px-3.5 py-3', perigo ? 'border-perigo bg-perigo-suave' : 'border-alerta bg-alerta-suave')}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Siren aria-hidden size={17} className={cx('flex-none', perigo ? 'text-perigo' : 'text-alerta')} />
        <strong className="text-sm">{alerta.evento}</strong>
        <Selo tom={perigo ? 'perigo' : 'semana'}>{alerta.severidade}</Selo>
      </div>
      <p className="text-xs text-tinta-2">{periodoDoAlerta(alerta.inicio, alerta.fim)}</p>
      <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <a
          href={URL_PORTAL_INMET}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-mar-forte no-underline hover:underline"
        >
          Ver no INMET <ExternalLink aria-hidden size={13} />
        </a>
        {alerta.guia && (
          <a href={href(`guias/${alerta.guia}`)} className="inline-flex min-h-8 items-center gap-0.5 text-xs font-bold text-tinta-2 no-underline hover:text-mar-forte hover:underline">
            O que fazer <ChevronRight aria-hidden size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
