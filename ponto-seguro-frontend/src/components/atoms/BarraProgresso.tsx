import { cx } from '../../lib/cx';

export function BarraProgresso({ valor, rotulo, className }: { valor: number; rotulo?: string; className?: string }) {
  const acessivel = rotulo
    ? { role: 'progressbar', 'aria-valuenow': valor, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': rotulo }
    : { 'aria-hidden': true };
  return (
    <div className={cx('h-2.5 overflow-hidden rounded-full bg-areia-3', className)} {...acessivel}>
      <div className={cx('h-full rounded-full transition-[width] duration-500', valor === 100 ? 'bg-mato' : 'bg-mar')} style={{ width: `${valor}%` }} />
    </div>
  );
}
