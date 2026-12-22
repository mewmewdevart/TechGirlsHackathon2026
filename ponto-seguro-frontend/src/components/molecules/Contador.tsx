import { Minus, Plus } from 'lucide-react';
import { BotaoIcone } from '../atoms/BotaoIcone';

export function Contador({
  id = 'contador',
  valor,
  min,
  max,
  rotulo,
  unidade = ['pessoa', 'pessoas'],
  onChange,
}: {
  id?: string;
  valor: number;
  min: number;
  max: number;
  rotulo: string;
  /** Como ler o número em voz alta: [singular, plural]. */
  unidade?: [string, string];
  onChange: (n: number) => void;
}) {
  const [um, varios] = unidade;
  return (
    <div className="@container/contador flex flex-wrap items-center justify-between gap-3">
      <span id={`${id}-rotulo`} className="font-bold">{rotulo}</span>
      <div className="flex items-center gap-2 rounded-full bg-areia-2 p-1 @max-[14rem]/contador:gap-1 @max-[14rem]/contador:[&_button]:size-9" role="group" aria-labelledby={`${id}-rotulo`}>
        <BotaoIcone rotulo={`Diminuir: ${rotulo}`} tom="topo" onClick={() => onChange(Math.max(min, valor - 1))} disabled={valor <= min}>
          <Minus size={20} aria-hidden />
        </BotaoIcone>
        <output aria-live="polite" aria-label={`${valor} ${valor === 1 ? um : varios}`} className="min-w-10 text-center text-2xl font-bold @max-[14rem]/contador:min-w-7 @max-[14rem]/contador:text-xl">
          {valor}
        </output>
        <BotaoIcone rotulo={`Aumentar: ${rotulo}`} tom="topo" onClick={() => onChange(Math.min(max, valor + 1))} disabled={valor >= max}>
          <Plus size={20} aria-hidden />
        </BotaoIcone>
      </div>
    </div>
  );
}
