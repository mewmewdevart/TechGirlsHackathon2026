import { CalendarRange, TrendingUp } from 'lucide-react';
import { GUIA_DO_RISCO, ICONE_RISCO } from '../../lib/aparencia';
import { NOME_RISCO } from '../../lib/format';
import { href } from '../../lib/router';
import type { RiscoLocal } from '../../lib/types';
import { IconeRedondo } from '../atoms/IconeRedondo';
import { NivelRisco } from '../atoms/NivelRisco';

export function CartaoRisco({ risco }: { risco: RiscoLocal & { reforcadoPor?: string } }) {
  const Icone = ICONE_RISCO[risco.risco];
  return (
    <li>
      <a href={href(`guias/${GUIA_DO_RISCO[risco.risco]}`)} className="flex h-full items-start gap-3 rounded-2xl bg-areia-2 p-3.5 text-tinta no-underline hover:bg-areia-3">
        <IconeRedondo className="size-10 bg-white text-mar-forte">
          <Icone aria-hidden size={20} />
        </IconeRedondo>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex flex-wrap items-center justify-between gap-2">
            <strong>{NOME_RISCO[risco.risco]}</strong>
            <NivelRisco nivel={risco.nivel} />
          </span>
          <span className="inline-flex items-center gap-1 text-sm text-tinta-2">
            <CalendarRange aria-hidden size={13} /> {risco.epoca}
          </span>
          {risco.reforcadoPor && (
            <span className="inline-flex items-center gap-1 text-sm font-bold text-laranja">
              <TrendingUp aria-hidden size={13} /> Mais provável agora
            </span>
          )}
        </span>
      </a>
    </li>
  );
}
