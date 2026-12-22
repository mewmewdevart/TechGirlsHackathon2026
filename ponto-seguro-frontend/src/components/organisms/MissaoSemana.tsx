import { ArrowRight } from 'lucide-react';
import { href } from '../../lib/router';
import { LinkBotao } from '../atoms/Botao';
import { Mascote } from '../atoms/Mascote';

export function MissaoSemana({ titulo }: { titulo: string }) {
  return (
    <section aria-labelledby="missao-titulo" className="flex items-center gap-3 overflow-hidden rounded-cartao bg-pessego p-5 shadow-cartao">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <h2 id="missao-titulo" className="text-sm font-bold tracking-wide text-noite/80 uppercase">Missão da semana</h2>
        <p className="text-xl font-bold text-noite">{titulo}</p>
        <LinkBotao variante="escuro" tamanho="pequeno" href={href('preparo')} className="mt-1">
          Fazer agora <ArrowRight aria-hidden size={16} />
        </LinkBotao>
      </div>
      <Mascote pose="mochila" tamanho={110} />
    </section>
  );
}
