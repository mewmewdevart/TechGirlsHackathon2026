import { useState } from 'react';
import { CalendarCheck, House, Siren, type LucideIcon } from 'lucide-react';
import type { Guia } from '../../data/guias';
import { cx } from '../../lib/cx';
import { Cartao } from '../atoms/Cartao';
import { BotaoOuvir } from '../molecules/BotaoOuvir';
import { ListaPassos } from '../molecules/ListaPassos';

type Momento = 'antes' | 'durante' | 'depois';

const MOMENTOS: { id: Momento; rotulo: string; icone: LucideIcon }[] = [
  { id: 'antes', rotulo: 'Antes', icone: CalendarCheck },
  { id: 'durante', rotulo: 'Durante', icone: Siren },
  { id: 'depois', rotulo: 'Depois', icone: House },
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
            className={cx('inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 font-bold transition', aba === m.id ? 'bg-mar text-white shadow-cartao' : 'text-tinta-2 hover:bg-white/70')}
          >
            <m.icone aria-hidden size={18} className="flex-none" />
            {m.rotulo}
          </button>
        ))}
      </div>
      <Cartao role="tabpanel" id={`painel-${aba}`} aria-labelledby={`aba-${aba}`} className="flex flex-col gap-3">
        <div className="flex justify-end">
          <BotaoOuvir rotulo="Ouvir os passos" texto={() => guia[aba].map((p, i) => `${i + 1}. ${p}`).join(' ')} />
        </div>
        <ListaPassos passos={guia[aba]} />
      </Cartao>
    </section>
  );
}
