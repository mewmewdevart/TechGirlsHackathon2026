import { ShieldAlert } from 'lucide-react';
import { cx } from '../../lib/cx';

export function AvisoSaude({ compacto = false }: { compacto?: boolean }) {
  return (
    <aside
      aria-label="Aviso importante"
      className={cx('flex items-center gap-3 rounded-cartao bg-areia-2 text-tinta-2', compacto ? 'px-4 py-3 text-sm' : 'p-4')}
    >
      <ShieldAlert aria-hidden size={20} className="flex-none text-mar-forte" />
      <p>
        Este app <strong className="text-tinta">não substitui</strong> médico, posto de saúde nem a Defesa Civil. Em perigo, ligue{' '}
        <a href="tel:192" className="inline-flex min-h-8 items-center font-bold text-perigo-forte underline">192</a> ou{' '}
        <a href="tel:193" className="inline-flex min-h-8 items-center font-bold text-perigo-forte underline">193</a>.
      </p>
    </aside>
  );
}
