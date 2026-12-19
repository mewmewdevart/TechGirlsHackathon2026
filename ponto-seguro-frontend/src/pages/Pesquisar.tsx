import { useEffect, useMemo, useRef, useState } from 'react';
import { Backpack, BookOpen, ChevronRight, FileText, ListChecks, Search } from 'lucide-react';
import { Cartao } from '../components/atoms/Cartao';
import { ChipEscolha } from '../components/molecules/ChipEscolha';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { buscar, SUGESTOES_BUSCA, type TipoResultado } from '../lib/busca';
import { href } from '../lib/router';
import { Mascote } from '../components/atoms/Mascote';

const ICONE: Record<TipoResultado, typeof Search> = { pagina: FileText, guia: BookOpen, passo: ListChecks, mochila: Backpack };

export function Pesquisar() {
  const [termo, setTermo] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const resultados = useMemo(() => buscar(termo), [termo]);

  // Abre já pronto para digitar.
  useEffect(() => campo.current?.focus(), []);

  return (
    <ModeloPagina titulo="Pesquisar" subtitulo="Procure em guias, passos e itens da mochila." voltar="inicio">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
        <label htmlFor="busca-campo" className="font-bold">O que você procura?</label>
        <div className="flex items-center gap-2 rounded-full border-2 border-borda-forte bg-white px-4 focus-within:border-mar">
          <Search aria-hidden size={20} className="flex-none text-tinta-3" />
          <input
            ref={campo}
            type="search"
            id="busca-campo"
            placeholder="Ex.: enchente, água, remédios"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            aria-controls="busca-resultados"
            enterKeyHint="search"
            className="min-h-12 w-full bg-transparent text-base outline-none focus-visible:outline-none"
          />
        </div>
      </form>

      {!termo.trim() ? (
        <div className="flex flex-col gap-3">
          <p className="text-tinta-2">Não sabe o que escrever? Toque em uma ideia:</p>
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
          <p className="sr-only" role="status">{resultados.length === 1 ? '1 resultado' : `${resultados.length} resultados`}</p>
          {resultados.length ? (
            <Cartao className="p-2 sm:p-3">
              <ul id="busca-resultados" className="flex flex-col divide-y divide-borda">
                {resultados.map((r) => {
                  const Icone = ICONE[r.tipo];
                  return (
                    <li key={r.id}>
                      <a href={href(r.rota)} className="flex min-h-14 items-center gap-3 rounded-md px-2 py-2 text-tinta no-underline hover:bg-areia-2">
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
            </Cartao>
          ) : (
            <div className="flex items-center gap-3">
              <Mascote pose="pensando" tamanho={64} />
              <p id="busca-resultados" className="text-tinta-2">Não achamos nada com “{termo}”. Tente outra palavra, como “chuva” ou “remédio”.</p>
            </div>
          )}
        </>
      )}
    </ModeloPagina>
  );
}
