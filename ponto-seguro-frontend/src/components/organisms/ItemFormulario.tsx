import type { ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import { BotaoIcone } from '../atoms/BotaoIcone';

export function ItemFormulario({ titulo, rotuloRemover, onRemover, children }: { titulo: string; rotuloRemover: string; onRemover: () => void; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-3 rounded-md bg-areia-2 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 text-sm font-bold text-tinta-2">{titulo}</span>
        <BotaoIcone tom="perigo" rotulo={rotuloRemover} onClick={onRemover}>
          <Trash2 aria-hidden size={18} />
        </BotaoIcone>
      </div>
      {children}
    </li>
  );
}
