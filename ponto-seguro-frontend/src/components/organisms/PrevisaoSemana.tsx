import { dataLocal } from '../../lib/atualizacao';
import { nomeDoDia, type Clima } from '../../lib/clima';
import { Carregando, Osso } from '../atoms/Esqueleto';
import { DiaPrevisao } from '../molecules/DiaPrevisao';
import { useRolagemHorizontal } from '../../hooks/useRolagemHorizontal';

const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function SemanaCarregando() {
  return (
    <Carregando texto="Carregando a previsão dos próximos dias…">
      <ul className="relative mx-auto flex w-fit max-w-full gap-4 overflow-hidden pt-1 pb-3">
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i} className="flex min-w-19 flex-none flex-col items-center gap-2 rounded-md border border-borda/80 bg-white px-2 py-3 shadow-cartao">
            <Osso className="h-4 w-10" />
            <Osso className="size-6.5 rounded-full" />
            <Osso className="h-4 w-12" />
            <Osso className="h-3 w-8" />
          </li>
        ))}
      </ul>
    </Carregando>
  );
}

/** Esmaece a borda que ainda tem dias escondidos, para mostrar que dá para arrastar. */
function mascara(noComeco: boolean, noFim: boolean): string | undefined {
  if (noComeco && noFim) return undefined;
  const esquerda = noComeco ? 'black 0' : 'transparent 0, black 2.5rem';
  const direita = noFim ? 'black 100%' : 'black calc(100% - 2.5rem), transparent 100%';
  return `linear-gradient(to right, ${esquerda}, ${direita})`;
}

export function PrevisaoSemana({ clima, carregando }: { clima: Clima | null; carregando?: boolean }) {
  const { ref, rolagem } = useRolagemHorizontal<HTMLOListElement>();
  if (!clima) return carregando ? <SemanaCarregando /> : null;
  // Usa a data de hoje do aparelho, não a da previsão guardada: sem internet, a previsão pode ser de outro dia.
  const hoje = dataLocal();
  const dias = clima.dias.filter((d) => d.data >= hoje);
  if (!dias.length) return null;
  return (
    <section aria-labelledby="dias-titulo" className="min-w-0">
      <h2 id="dias-titulo" className="sr-only">Previsão para 8 dias</h2>
      <ol
        ref={ref}
        style={{ maskImage: mascara(rolagem.noComeco, rolagem.noFim) }}
        className="relative mx-auto flex w-fit max-w-full snap-x gap-4 overflow-x-auto pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {dias.map((d) => {
          const nome = nomeDoDia(d.data, hoje);
          const rotulo = nome === 'hoje' ? 'Hoje' : nome === 'amanhã' ? 'Amanhã' : SEMANA[new Date(`${d.data}T12:00:00`).getDay()];
          return <DiaPrevisao key={d.data} dia={d} rotulo={rotulo} hoje={nome === 'hoje'} />;
        })}
      </ol>
      {rolagem.rola && (
        <div aria-hidden className="mx-auto mt-1 h-1.5 w-full max-w-60 overflow-hidden rounded-full bg-tinta/15">
          <div
            className="h-full rounded-full bg-mar transition-[margin] duration-75"
            style={{ width: `${rolagem.visivel * 100}%`, marginLeft: `${rolagem.inicio * 100}%` }}
          />
        </div>
      )}
    </section>
  );
}
