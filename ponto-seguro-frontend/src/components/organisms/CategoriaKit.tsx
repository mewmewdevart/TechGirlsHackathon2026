import { Baby, CheckCircle2, ChevronDown, Droplets, FileText, Flashlight, HeartPulse, ShieldHalf, type LucideIcon } from 'lucide-react';
import type { CategoriaKit as Categoria } from '../../data/kit';
import { cx } from '../../lib/cx';
import type { ItemKit as Item } from '../../lib/plano';
import { IconeRedondo } from '../atoms/IconeRedondo';
import { ItemKit } from '../molecules/ItemKit';

const ICONE: Record<Categoria, LucideIcon> = {
  'Água e comida': Droplets,
  'Luz e comunicação': Flashlight,
  'Saúde e higiene': HeartPulse,
  Documentos: FileText,
  Proteção: ShieldHalf,
  'Cuidados especiais': Baby,
};

export function CategoriaKit({ categoria, itens, visiveis, tenho, onAlternar }: {
  categoria: Categoria;
  itens: Item[];
  visiveis: Item[];
  tenho: Record<string, boolean>;
  onAlternar: (id: string) => void;
}) {
  const ok = itens.filter((i) => tenho[i.id]).length;
  const completa = ok === itens.length;
  const Icone = ICONE[categoria];

  return (
    <details open className="group rounded-cartao border border-borda/80 bg-white shadow-cartao print:break-inside-avoid print:border-borda print:shadow-none">
      <summary className="flex min-h-16 items-center gap-3 px-4 py-3 sm:px-5">
        <IconeRedondo className={cx('size-10', completa ? 'bg-mato-suave text-mato' : 'bg-mar-suave text-mar-forte')}>
          <Icone aria-hidden size={20} />
        </IconeRedondo>
        <span className="min-w-0 flex-1 text-lg leading-tight font-bold [overflow-wrap:anywhere]">{categoria}</span>
        <span className={cx('inline-flex flex-none items-center gap-1 text-sm font-bold whitespace-nowrap', completa ? 'text-mato' : 'text-tinta-2')}>
          {completa ? (
            <>
              <CheckCircle2 aria-hidden size={16} /> Completo
            </>
          ) : (
            `${ok} de ${itens.length}`
          )}
        </span>
        <ChevronDown aria-hidden size={18} className="text-tinta-3 transition-transform group-open:rotate-180 print:hidden" />
      </summary>
      <ul className="px-4 pb-2 sm:px-5">
        {visiveis.map((i) => <ItemKit key={i.id} item={i} tem={Boolean(tenho[i.id])} onAlternar={() => onAlternar(i.id)} />)}
      </ul>
    </details>
  );
}
