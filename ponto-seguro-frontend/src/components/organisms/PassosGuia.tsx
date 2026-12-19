import { useState } from 'react';
import type { Guia } from '../../data/guias';
import { cx } from '../../lib/cx';
import { dividirPasso } from '../../lib/passos';
import { Cartao } from '../atoms/Cartao';
import { BotaoOuvir } from '../molecules/BotaoOuvir';

type Momento = 'antes' | 'durante' | 'depois';

const MOMENTOS: { id: Momento; rotulo: string }[] = [
  { id: 'antes', rotulo: 'Antes' },
  { id: 'durante', rotulo: 'Durante' },
  { id: 'depois', rotulo: 'Depois' },
];

export function PassosGuia({ guia }: { guia: Guia }) {
  const [aba, setAba] = useState<Momento>('durante');

  const mover = (tecla: string) => {
    if (tecla !== 'ArrowRight' && tecla !== 'ArrowLeft') return;
    const i = MOMENTOS.findIndex((m) => m.id === aba);
    const prox = MOMENTOS[(i + (tecla === 'ArrowRight' ? 1 : MOMENTOS.length - 1)) % MOMENTOS.length];
    setAba(prox.id);
    document.getElementById(`aba-${prox.id}`)?.focus();
  };

  return (
    <section aria-labelledby="o-que-fazer" className="flex flex-col gap-3">
      <h2 id="o-que-fazer" className="text-xl">O que fazer</h2>
      <div role="tablist" aria-label="Momento" className="grid grid-cols-3 gap-1 rounded-full border border-borda/70 bg-areia-2 p-1">
        {MOMENTOS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            id={`aba-${m.id}`}
            aria-selected={aba === m.id}
            aria-controls={`painel-${m.id}`}
            tabIndex={aba === m.id ? 0 : -1}
            onClick={() => setAba(m.id)}
            onKeyDown={(e) => mover(e.key)}
            className={cx('min-h-11 rounded-full font-bold transition', aba === m.id ? 'bg-mar text-white shadow-cartao' : 'text-tinta-2 hover:bg-white/70')}
          >
            {m.rotulo}
          </button>
        ))}
      </div>
      <Cartao role="tabpanel" id={`painel-${aba}`} aria-labelledby={`aba-${aba}`} className="flex flex-col gap-3">
        <div className="flex justify-end">
          <BotaoOuvir rotulo="Ouvir os passos" texto={() => guia[aba].map((p, i) => `${i + 1}. ${p}`).join(' ')} />
        </div>
        <ol className="flex flex-col">
          {guia[aba].map((p, i) => {
            const [acao, motivo] = dividirPasso(p);
            return (
              <li key={p} className="relative flex gap-3.5 pb-4 before:absolute before:top-9 before:bottom-0 before:left-[15px] before:border-l-2 before:border-dashed before:border-mar-borda last:pb-0 last:before:hidden">
                <span aria-hidden className="relative grid size-8 flex-none place-items-center rounded-full bg-mar text-sm font-bold text-white">{i + 1}</span>
                <span className="flex flex-col gap-0.5 pt-1">
                  <span className="font-bold">{acao}</span>
                  {motivo && <span className="text-tinta-2">{motivo}</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </Cartao>
    </section>
  );
}
