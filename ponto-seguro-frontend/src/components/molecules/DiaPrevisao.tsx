import { Droplets } from 'lucide-react';
import { descreverTempo, type Dia } from '../../lib/clima';
import { cx } from '../../lib/cx';
import { IconeTempo } from '../atoms/IconeTempo';

export function DiaPrevisao({ dia, rotulo, hoje }: { dia: Dia; rotulo: string; hoje: boolean }) {
  const { texto } = descreverTempo(dia.codigo);
  return (
    <li
      title={`${rotulo}: ${texto}`}
      className={cx(
        'relative flex min-w-19 flex-none snap-start flex-col items-center gap-1 rounded-md px-2 py-3 text-center shadow-cartao',
        hoje ? 'bg-mar text-white' : 'border border-borda/80 bg-white text-tinta',
      )}
    >
      <span className="text-sm font-bold">{rotulo}</span>
      <span className={hoje ? 'text-pessego' : 'text-mar'}>
        <IconeTempo codigo={dia.codigo} tamanho={26} />
      </span>
      <span className="sr-only">{texto}, </span>
      <span className="text-sm">
        <strong>{Math.round(dia.max)}°</strong> <span className={hoje ? 'text-white/75' : 'text-tinta-3'}>{Math.round(dia.min)}°</span>
      </span>
      <span className={cx('inline-flex items-center gap-0.5 text-xs font-bold', dia.chuvaProb >= 60 ? (hoje ? 'text-pessego' : 'text-mar-forte') : hoje ? 'text-white/80' : 'text-tinta-3')}>
        <Droplets aria-hidden size={11} /> {dia.chuvaProb}%
      </span>
    </li>
  );
}
