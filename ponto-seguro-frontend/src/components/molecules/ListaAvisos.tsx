import { AlertTriangle, ChevronRight } from 'lucide-react';
import type { AvisoTempo } from '../../lib/clima';
import { cx } from '../../lib/cx';
import { href } from '../../lib/router';

export function ListaAvisos({ avisos }: { avisos: AvisoTempo[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {avisos.map((a) => (
        <li key={a.id}>
          <a
            href={href(`guias/${a.guia}`)}
            className={cx(
              'flex items-start gap-3 rounded-2xl px-3.5 py-3 text-tinta no-underline transition hover:brightness-97',
              a.nivel === 'perigo' ? 'bg-perigo-suave [&>svg:first-child]:text-perigo' : 'bg-alerta-suave [&>svg:first-child]:text-alerta',
            )}
          >
            <AlertTriangle aria-hidden size={18} className="mt-0.5 flex-none" />
            <span className="flex min-w-0 flex-1 flex-col">
              <strong>{a.titulo}</strong>
              <span className="text-sm text-tinta-2">{a.texto}</span>
            </span>
            <ChevronRight aria-hidden size={16} className="mt-1 flex-none text-tinta-3" />
          </a>
        </li>
      ))}
    </ul>
  );
}
