import { ArrowRight, Home } from 'lucide-react';
import type { Contexto } from '../app/contexto';
import { LinkBotao } from '../components/atoms/Botao';
import { Cartao } from '../components/atoms/Cartao';
import { Mascote } from '../components/atoms/Mascote';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { useTituloPagina } from '../lib/hooks';
import { NOME_RISCO_CURTO } from '../lib/format';
import { organizarPassos, pessoasNaCasa, riscosOrdenados } from '../lib/plano';
import { href } from '../lib/router';

function juntar(itens: string[]): string {
  return itens.length <= 1 ? (itens[0] ?? '') : `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}`;
}

/** Tela logo depois do formulário: mostra o que o app entendeu e os 3 primeiros passos. */
export function PlanoPronto({ estado, perfil, municipio }: Contexto) {
  useTituloPagina('Seu plano está pronto');
  const passos = organizarPassos(perfil, municipio, estado);
  const agora = passos.filter((p) => p.situacao === 'agora' || p.situacao === 'repetir');
  const perigos = riscosOrdenados(municipio).filter((r) => r.nivel !== 'baixo').slice(0, 2).map((r) => NOME_RISCO_CURTO[r.risco]);
  const pessoas = pessoasNaCasa(perfil);
  const resumo = `Em ${municipio.nome}, os maiores perigos são ${juntar(perigos)}. Seu plano tem ${passos.length} passos para ${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'}.`;

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-5 pt-2">
      <div className="flex flex-col items-center gap-3 text-center">
        <Mascote pose="festa" tamanho={104} />
        <h1 tabIndex={-1} className="text-[clamp(1.6rem,5vw,2rem)] outline-none">Pronto! Seu plano está feito.</h1>
        <p className="text-lg text-tinta-2">{resumo}</p>
        <BotaoOuvir texto={() => `Pronto! Seu plano está feito. ${resumo} Comece por estes: ${agora.map((p) => p.tarefa.titulo).join('. ')}.`} />
      </div>

      <Cartao className="flex flex-col gap-3">
        <h2 className="text-lg">Comece por {agora.length === 1 ? 'este' : `estes ${agora.length}`}:</h2>
        <ol className="flex flex-col gap-2.5">
          {agora.map((p, i) => (
            <li key={p.tarefa.id} className="flex items-start gap-3">
              <span aria-hidden className="grid size-7 flex-none place-items-center rounded-full bg-mar text-sm font-bold text-white">{i + 1}</span>
              <span className="flex min-w-0 [overflow-wrap:anywhere] flex-col">
                <strong>{p.tarefa.titulo}</strong>
                <span className="text-sm text-tinta-2">{p.tarefa.detalhe}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-tinta-3">Os outros passos ficam para depois. Um de cada vez.</p>
      </Cartao>

      <div className="flex flex-col gap-2.5">
        <LinkBotao href={href('preparo')} tamanho="grande">
          Ver meus passos <ArrowRight aria-hidden size={20} />
        </LinkBotao>
        <LinkBotao href={href('inicio')} variante="secundario">
          <Home aria-hidden size={18} /> Ir para meu plano
        </LinkBotao>
      </div>
      <p className="text-center text-sm text-tinta-3">Tudo fica salvo só neste aparelho. Você pode mudar as respostas quando quiser.</p>
    </div>
  );
}
