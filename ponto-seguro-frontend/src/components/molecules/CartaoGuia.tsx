import { ChevronRight } from 'lucide-react';
import type { Guia } from '../../data/guias';
import { href } from '../../lib/router';
import { ImagemGuia } from '../atoms/ImagemGuia';

export function CartaoGuia({ guia }: { guia: Guia }) {
  return (
    <li className="@container min-w-0">
      <a
        href={href(`guias/${guia.id}`)}
        className="flex h-full items-center gap-3 rounded-cartao border border-borda/80 bg-white p-4 text-tinta no-underline shadow-cartao transition hover:-translate-y-0.5 hover:border-mar-borda hover:shadow-cartao-alto"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <strong className="text-lg leading-tight">{guia.titulo}</strong>
          <span className="text-sm text-tinta-2">{guia.resumo}</span>
          <span className="mt-1 inline-flex items-center gap-0.5 text-sm font-bold text-mar-forte">
            Ver o que fazer <ChevronRight aria-hidden size={16} />
          </span>
        </span>
        <ImagemGuia id={guia.id} className="h-22 w-28 shadow-cartao @max-[17rem]:hidden" />
      </a>
    </li>
  );
}
