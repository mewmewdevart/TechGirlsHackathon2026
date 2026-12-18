import { CalendarDays, ChevronDown, ChevronRight } from 'lucide-react';
import { cx } from '../../lib/cx';
import { dataCurta } from '../../lib/format';
import type { SituacaoTarefa, Tarefa } from '../../lib/plano';
import { href } from '../../lib/router';
import { acoes } from '../../lib/store';
import { avisar } from '../../lib/toast';
import { Checar } from '../atoms/Checar';
import { Selo, type TomSelo } from '../atoms/Selo';
import { BotaoOuvir } from './BotaoOuvir';

const SITUACAO: Record<SituacaoTarefa, { rotulo: string; tom: TomSelo }> = {
  feita: { rotulo: 'Feito', tom: 'feito' },
  atrasada: { rotulo: 'Atrasado', tom: 'atrasado' },
  'esta-semana': { rotulo: 'Esta semana', tom: 'semana' },
  depois: { rotulo: 'Depois', tom: 'depois' },
};

const ROTULO_LINK = { kit: 'Abrir a mochila', plano: 'Abrir o plano familiar', emergencia: 'Ver postos perto' } as const;

function alternar(tarefa: Tarefa, estavaFeita: boolean) {
  acoes.alternarTarefa(tarefa.id);
  if (!estavaFeita) avisar(`Feito: ${tarefa.titulo}`, { acao: { rotulo: 'Desfazer', fn: () => acoes.alternarTarefa(tarefa.id) } });
}

export function TarefaItem({ tarefa, situacao }: { tarefa: Tarefa; situacao: SituacaoTarefa }) {
  const feita = situacao === 'feita';
  const idInput = `tarefa-${tarefa.id}`;
  const destino = tarefa.link ? href(tarefa.link) : tarefa.guia ? href(`guias/${tarefa.guia}`) : null;
  const rotuloDestino = tarefa.link ? ROTULO_LINK[tarefa.link] : 'Como fazer';
  const { rotulo, tom } = SITUACAO[situacao];

  return (
    <li className="relative flex gap-3.5 pb-3 before:absolute before:top-10 before:bottom-0 before:left-[15px] before:border-l-2 before:border-dashed before:border-borda-forte last:pb-0 last:before:hidden">
      <label htmlFor={idInput} className="relative z-10 pt-3.5">
        <Checar id={idInput} checked={feita} onChange={() => alternar(tarefa, feita)} aria-describedby={`${idInput}-situacao`} />
        <span className="sr-only">{tarefa.titulo}</span>
      </label>
      <div className={cx('flex min-w-0 flex-1 flex-col gap-2 rounded-cartao bg-white px-4 py-3.5 shadow-cartao', feita && 'opacity-75')}>
        <label htmlFor={idInput} aria-hidden className={cx('cursor-pointer font-bold', feita && 'text-tinta-2 line-through decoration-2')}>
          {tarefa.titulo}
        </label>
        {!feita && (
          <details className="group">
            <summary className="inline-flex min-h-8 items-center gap-1 text-sm font-bold text-mar-forte">
              Como fazer? <ChevronDown aria-hidden size={14} className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="mt-1 flex items-start gap-2">
              <p className="flex-1 text-tinta-2">{tarefa.detalhe}</p>
              <BotaoOuvir compacto texto={`${tarefa.titulo}. ${tarefa.detalhe}`} />
            </div>
          </details>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span id={`${idInput}-situacao`}>
            <Selo tom={tom}>
              {!feita && <CalendarDays aria-hidden size={13} />}
              {rotulo}
              {!feita && <> · até {dataCurta(tarefa.prazo)}</>}
            </Selo>
          </span>
          {destino && !feita && (
            <a href={destino} className="inline-flex min-h-8 items-center gap-0.5 text-sm font-bold text-mar-forte no-underline hover:underline">
              {rotuloDestino} <ChevronRight aria-hidden size={16} />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
