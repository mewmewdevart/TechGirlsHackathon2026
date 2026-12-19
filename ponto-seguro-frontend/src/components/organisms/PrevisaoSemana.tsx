import { dataLocal } from '../../lib/atualizacao';
import { nomeDoDia, type Clima } from '../../lib/clima';
import { Carregando, Osso } from '../atoms/Esqueleto';
import { DiaPrevisao } from '../molecules/DiaPrevisao';

const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function SemanaCarregando() {
  return (
    <Carregando texto="Carregando a previsão dos próximos dias…">
      <ul className="relative -mx-4 flex gap-4 overflow-hidden px-4 pt-1 pb-3 sm:mx-auto sm:w-fit sm:max-w-full sm:px-0">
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

export function PrevisaoSemana({ clima, carregando }: { clima: Clima | null; carregando?: boolean }) {
  if (!clima) return carregando ? <SemanaCarregando /> : null;
  // Usa a data de hoje do aparelho, não a da previsão guardada: sem internet, a previsão pode ser de outro dia.
  const hoje = dataLocal();
  const dias = clima.dias.filter((d) => d.data >= hoje);
  if (!dias.length) return null;
  return (
    <section aria-labelledby="dias-titulo">
      <h2 id="dias-titulo" className="sr-only">Previsão para 8 dias</h2>
      <ol className="relative -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pt-1 pb-3 sm:mx-auto sm:w-fit sm:max-w-full sm:px-0">
        {dias.map((d) => {
          const nome = nomeDoDia(d.data, hoje);
          const rotulo = nome === 'hoje' ? 'Hoje' : nome === 'amanhã' ? 'Amanhã' : SEMANA[new Date(`${d.data}T12:00:00`).getDay()];
          return <DiaPrevisao key={d.data} dia={d} rotulo={rotulo} hoje={nome === 'hoje'} />;
        })}
      </ol>
    </section>
  );
}
