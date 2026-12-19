import { ChevronRight, ExternalLink, Siren } from 'lucide-react';
import { cx } from '../../lib/cx';
import { periodoDoAlerta, URL_PORTAL_INMET, type AlertaOficial } from '../../lib/inmet';
import { href } from '../../lib/router';
import { IconeRedondo } from '../atoms/IconeRedondo';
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
      className={cx(
        'flex items-start gap-3.5 rounded-cartao border p-4 shadow-cartao',
        perigo ? 'border-perigo/25 bg-perigo-suave' : 'border-alerta/25 bg-alerta-suave',
      )}
    >
      <IconeRedondo className={cx('size-10 bg-white/80', perigo ? 'text-perigo' : 'text-alerta')}>
        <Siren aria-hidden size={18} />
      </IconeRedondo>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="text-base leading-snug text-tinta">{alerta.evento}</strong>
          <Selo tom={perigo ? 'perigo' : 'pessego'}>{nivel}</Selo>
        </div>
        <p className="text-xs text-tinta-2">{periodoDoAlerta(alerta.inicio, alerta.fim)} · INMET</p>
        <div className={cx('mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-2', perigo ? 'border-perigo/15' : 'border-alerta/15')}>
          {alerta.guia && (
            <a href={href(`guias/${alerta.guia}`)} className="inline-flex min-h-8 items-center gap-0.5 text-sm font-bold text-mar-forte no-underline hover:underline">
              O que fazer <ChevronRight aria-hidden size={15} />
            </a>
          )}
          <a
            href={URL_PORTAL_INMET}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-tinta-2 no-underline hover:text-mar-forte hover:underline"
          >
            Ver no INMET <ExternalLink aria-hidden size={13} />
          </a>
        </div>
      </div>
    </article>
  );
}
