import { ChevronRight, ExternalLink, Siren } from 'lucide-react';
import { cx } from '../../lib/cx';
import { periodoDoAlerta, URL_PORTAL_INMET, type AlertaOficial } from '../../lib/inmet';
import { href } from '../../lib/router';
import { Selo } from '../atoms/Selo';

/** O INMET usa "Perigo Potencial", "Perigo" e "Grande Perigo". Mostramos em palavras do dia a dia. */
const NIVEL_SIMPLES: Record<string, string> = {
  'Perigo Potencial': 'Atenção',
  Perigo: 'Perigo',
  'Grande Perigo': 'Perigo muito grande',
};

export function CartaoAlertaOficial({ alerta }: { alerta: AlertaOficial }) {
  const nivel = NIVEL_SIMPLES[alerta.severidade] ?? alerta.severidade;
  const perigo = alerta.nivel === 'perigo';
  return (
    <article
      aria-label={`Alerta oficial: ${alerta.evento}, ${nivel}`}
      className={cx('flex flex-col gap-1.5 rounded-md  px-3.5 py-3', perigo ? 'border-perigo bg-perigo-suave' : 'border-alerta bg-alerta-suave')}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Siren aria-hidden size={17} className={cx('flex-none', perigo ? 'text-perigo' : 'text-alerta')} />
        <strong className="text-sm">{alerta.evento}</strong>
        <Selo tom={perigo ? 'perigo' : 'semana'}>{nivel}</Selo>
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
