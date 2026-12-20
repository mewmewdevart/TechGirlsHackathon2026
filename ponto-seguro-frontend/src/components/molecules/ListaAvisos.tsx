import { AlertTriangle, ChevronRight } from 'lucide-react';
import type { AvisoTempo } from '../../lib/clima';
import { cx } from '../../lib/cx';
import { href } from '../../lib/router';
import { IconeRedondo } from '../atoms/IconeRedondo';
import { Selo } from '../atoms/Selo';

export function ListaAvisos({ avisos }: { avisos: AvisoTempo[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {avisos.map((a) => {
        const perigo = a.nivel === 'perigo';
        return (
          <li key={a.id}>
            <a
              href={href(`guias/${a.guia}`)}
              className={cx(
                'group flex items-start gap-3.5 rounded-cartao border p-4 text-tinta no-underline shadow-cartao transition hover:shadow-cartao-alto',
                perigo ? 'border-perigo/25 bg-perigo-suave hover:border-perigo/45' : 'border-alerta/25 bg-alerta-suave hover:border-alerta/45',
              )}
            >
              <IconeRedondo className={cx('size-10 bg-white/80', perigo ? 'text-perigo' : 'text-alerta')}>
                <AlertTriangle aria-hidden size={18} />
              </IconeRedondo>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="leading-snug text-tinta">{a.titulo}</strong>
                  <Selo tom={perigo ? 'perigo' : 'pessego'}>{perigo ? 'Perigo' : 'Atenção'}</Selo>
                </span>
                <span className="text-xs font-bold text-tinta-3">Previsão do app · não é alerta oficial</span>
                <span className="text-sm text-tinta-2">{a.texto}</span>
                <span className="mt-1 inline-flex items-center gap-0.5 text-sm font-bold text-mar-forte group-hover:underline">
                  O que fazer <ChevronRight aria-hidden size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
