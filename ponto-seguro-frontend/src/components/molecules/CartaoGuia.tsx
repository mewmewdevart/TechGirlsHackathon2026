import { ChevronRight } from 'lucide-react';
import type { Guia } from '../../data/guias';
import { COR_GUIA } from '../../lib/aparencia';
import { href } from '../../lib/router';
import { ImagemGuia } from '../atoms/ImagemGuia';

export function CartaoGuia({ guia }: { guia: Guia }) {
  return (
    <li>
      <a
        href={href(`guias/${guia.id}`)}
        style={{ background: COR_GUIA[guia.id] }}
        className="flex h-full items-center gap-3 rounded-cartao p-4 text-tinta no-underline shadow-cartao transition hover:-translate-y-0.5 hover:shadow-cartao-alto"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <strong className="text-lg leading-tight">{guia.titulo}</strong>
          <span className="text-sm text-tinta-2">{guia.resumo}</span>
          <span className="mt-1 inline-flex items-center gap-0.5 text-sm font-bold text-mar-forte">
            Ver o que fazer <ChevronRight aria-hidden size={16} />
          </span>
        </span>
        <ImagemGuia id={guia.id} className="h-22 w-28 shadow-cartao" />
      </a>
    </li>
  );
}
