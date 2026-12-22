import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

interface OpcaoSegmentada<T extends string> {
  valor: T;
  rotulo: ReactNode;
}

export function Segmentado<T extends string>({ nome, rotulo, opcoes, valor, onChange }: {
  nome: string;
  rotulo: string;
  opcoes: OpcaoSegmentada<T>[];
  valor: T | null;
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={rotulo} className="grid auto-cols-[minmax(0,1fr)] grid-flow-col gap-1 rounded-full border border-borda/70 bg-areia-2 p-1 print:hidden">
      {opcoes.map((o) => (
        <label
          key={o.valor}
          className={cx(
            'flex min-h-11 min-w-0 cursor-pointer flex-wrap items-center justify-center gap-x-1.5 rounded-full px-2 leading-tight text-center text-sm font-bold transition has-focus-visible:outline-3 has-focus-visible:outline-mar',
            valor === o.valor ? 'bg-mar text-white shadow-cartao' : 'text-tinta-2 hover:bg-white/70',
          )}
        >
          <input type="radio" name={nome} value={o.valor} checked={valor === o.valor} onChange={() => onChange(o.valor)} className="sr-only" />
          {o.rotulo}
        </label>
      ))}
    </div>
  );
}
