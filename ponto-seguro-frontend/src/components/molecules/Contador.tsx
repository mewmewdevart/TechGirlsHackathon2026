import { Minus, Plus } from 'lucide-react';
import { BotaoIcone } from '../atoms/BotaoIcone';

export function Contador({ valor, min, max, rotulo, onChange }: { valor: number; min: number; max: number; rotulo: string; onChange: (n: number) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span id="contador-rotulo" className="font-bold">{rotulo}</span>
      <div className="flex items-center gap-2 rounded-full bg-areia-2 p-1" role="group" aria-labelledby="contador-rotulo">
        <BotaoIcone rotulo="Uma pessoa a menos" tom="topo" onClick={() => onChange(Math.max(min, valor - 1))} disabled={valor <= min}>
          <Minus size={20} aria-hidden />
        </BotaoIcone>
        <output aria-live="polite" aria-label={`${valor} ${valor === 1 ? 'pessoa' : 'pessoas'}`} className="min-w-10 text-center text-2xl font-bold">
          {valor}
        </output>
        <BotaoIcone rotulo="Uma pessoa a mais" tom="topo" onClick={() => onChange(Math.min(max, valor + 1))} disabled={valor >= max}>
          <Plus size={20} aria-hidden />
        </BotaoIcone>
      </div>
    </div>
  );
}
