import { Info } from 'lucide-react';

export function Fonte({ fontes, revisado }: { fontes: string[]; revisado: string }) {
  return (
    <details className="group text-sm text-tinta-2">
      <summary className="inline-flex min-h-8 items-center gap-1.5 font-bold text-mar-forte">
        <Info aria-hidden size={14} /> De onde vem esta informação?
      </summary>
      <p className="mt-2">
        {fontes.join('; ')}. Revisado em {revisado}. Conteúdo de demonstração: confira nos canais oficiais.
      </p>
    </details>
  );
}
