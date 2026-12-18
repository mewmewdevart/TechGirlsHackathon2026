import { useMemo, useRef, useState, type RefObject } from 'react';
import { Backpack, BookOpen, ChevronRight, FileText, ListChecks, Search, X } from 'lucide-react';
import { buscar, SUGESTOES_BUSCA, type TipoResultado } from '../../lib/busca';
import { href } from '../../lib/router';
import { BotaoIcone } from '../atoms/BotaoIcone';
import { Dialogo } from '../atoms/Dialogo';
import { ChipEscolha } from '../molecules/ChipEscolha';

const ICONE: Record<TipoResultado, typeof Search> = { pagina: FileText, guia: BookOpen, passo: ListChecks, mochila: Backpack };

export function PainelBusca({ dialogo }: { dialogo: RefObject<HTMLDialogElement | null> }) {
  const [termo, setTermo] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const resultados = useMemo(() => buscar(termo), [termo]);
  const fechar = () => dialogo.current?.close();

  return (
    <Dialogo ref={dialogo} lado="esquerda" aria-labelledby="busca-titulo" onClose={() => setTermo('')}>
      <div className="flex flex-col gap-4 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-6">
        <div className="flex items-center justify-between">
          <h2 id="busca-titulo" className="text-xl">Pesquisar</h2>
          <BotaoIcone rotulo="Fechar a pesquisa" onClick={fechar}>
            <X aria-hidden size={20} />
          </BotaoIcone>
        </div>
        <div className="flex items-center gap-2 rounded-full border-2 border-borda-forte bg-white px-4 focus-within:border-mar">
          <Search aria-hidden size={20} className="flex-none text-tinta-3" />
          <input
            ref={campo}
            type="search"
            id="busca-campo"
            placeholder="Ex.: enchente, água, remédios"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            aria-label="O que você procura?"
            aria-controls="busca-resultados"
            className="min-h-12 w-full bg-transparent text-base outline-none focus-visible:outline-none"
          />
        </div>
        {!termo.trim() ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-tinta-2">Procure em guias, passos e itens da mochila.</p>
            <ul className="flex flex-wrap gap-2">
              {SUGESTOES_BUSCA.map((s) => (
                <li key={s}>
                  <ChipEscolha onClick={() => { setTermo(s); campo.current?.focus(); }}>{s}</ChipEscolha>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <p className="sr-only" role="status">{resultados.length} resultados</p>
            {resultados.length ? (
              <ul id="busca-resultados" className="flex flex-col">
                {resultados.map((r) => {
                  const Icone = ICONE[r.tipo];
                  return (
                    <li key={r.id}>
                      <a href={href(r.rota)} onClick={fechar} className="flex min-h-14 items-center gap-3 rounded-2xl px-2 py-2 text-tinta no-underline hover:bg-areia-2">
                        <Icone aria-hidden size={20} className="flex-none text-mar" />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <strong>{r.titulo}</strong>
                          <span className="text-sm text-tinta-3">{r.onde}</span>
                        </span>
                        <ChevronRight aria-hidden size={16} className="flex-none text-tinta-3" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p id="busca-resultados" className="text-tinta-2">Nada encontrado para “{termo}”. Tente outra palavra.</p>
            )}
          </>
        )}
      </div>
    </Dialogo>
  );
}
