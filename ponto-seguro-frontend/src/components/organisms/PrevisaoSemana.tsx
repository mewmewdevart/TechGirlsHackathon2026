import { nomeDoDia, type Clima } from '../../lib/clima';
import { DiaPrevisao } from '../molecules/DiaPrevisao';

const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function PrevisaoSemana({ clima }: { clima: Clima | null }) {
  if (!clima) return null;
  const hoje = clima.agora.hora.slice(0, 10);
  return (
    <section aria-labelledby="dias-titulo">
      <h2 id="dias-titulo" className="sr-only">Previsão para 8 dias</h2>
      <ol className="relative -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pt-1 pb-3 sm:mx-auto sm:w-fit sm:max-w-full sm:px-0">
        {clima.dias.map((d) => {
          const nome = nomeDoDia(d.data, hoje);
          const rotulo = nome === 'hoje' ? 'Hoje' : nome === 'amanhã' ? 'Amanhã' : SEMANA[new Date(`${d.data}T12:00:00`).getDay()];
          return <DiaPrevisao key={d.data} dia={d} rotulo={rotulo} hoje={nome === 'hoje'} />;
        })}
      </ol>
    </section>
  );
}
