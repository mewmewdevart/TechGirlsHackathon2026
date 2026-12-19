import type { LucideIcon } from 'lucide-react';
import { Check } from 'lucide-react';
import { cx } from '../../lib/cx';

/** Grade de opções grandes, fáceis de tocar com pressa. Uma opção por vez (aria-pressed). */
export function EscolhaGrande<T extends string>({ opcoes, valor, onChange, rotulo }: {
  opcoes: { id: T; rotulo: string; detalhe: string; icone: LucideIcon }[];
  valor: T | null;
  onChange: (id: T) => void;
  rotulo: string;
}) {
  return (
    <ul aria-label={rotulo} className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
      {opcoes.map(({ id, rotulo: titulo, detalhe, icone: Icone }) => {
        const marcado = valor === id;
        return (
          <li key={id}>
            <button
              type="button"
              aria-pressed={marcado}
              onClick={() => onChange(id)}
              className={cx(
                'relative flex h-full min-h-24 w-full flex-col items-start gap-1.5 rounded-cartao border-2 p-3.5 text-left transition active:scale-[0.98]',
                marcado ? 'border-mar bg-mar text-white shadow-cartao-alto' : 'border-borda/80 bg-white text-tinta shadow-cartao hover:border-mar hover:shadow-cartao-alto',
              )}
            >
              <Icone aria-hidden size={26} className={marcado ? 'text-white' : 'text-mar'} />
              <strong className="leading-tight">{titulo}</strong>
              <span className={cx('text-sm leading-snug', marcado ? 'text-white/90' : 'text-tinta-2')}>{detalhe}</span>
              {marcado && <Check aria-hidden size={18} className="absolute top-3 right-3 animate-marcar" />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
