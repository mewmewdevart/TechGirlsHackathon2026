import { Gift } from 'lucide-react';
import { cx } from '../../lib/cx';
import type { ItemKit as Item } from '../../lib/plano';
import { Checar } from '../atoms/Checar';
import { Selo } from '../atoms/Selo';

export function ItemKit({ item, tem, onAlternar }: { item: Item; tem: boolean; onAlternar: () => void }) {
  const id = `kit-${item.id}`;
  return (
    <li className="flex items-start gap-3.5 border-t border-borda py-3 first:border-t-0">
      <span className="pt-0.5 print:hidden">
        <Checar id={id} checked={tem} onChange={onAlternar} />
      </span>
      <span aria-hidden className="hidden size-5 flex-none rounded border-2 border-tinta print:block" />
      <label htmlFor={id} className="flex min-w-0 flex-1 cursor-pointer flex-col gap-1">
        <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <span className={cx('font-bold', tem && 'text-tinta-2 line-through decoration-2')}>{item.nome}</span>
          {(item.quantidadeTexto || item.gratis) && (
            <span className="flex flex-wrap items-center gap-1.5">
              {item.quantidadeTexto && <Selo tom="mar">{item.quantidadeTexto}</Selo>}
              {item.gratis && (
                <Selo tom="feito">
                  <Gift aria-hidden size={13} /> De graça
                </Selo>
              )}
            </span>
          )}
        </span>
        {item.dica && <span className="text-sm text-tinta-2">{item.dica}</span>}
      </label>
    </li>
  );
}
