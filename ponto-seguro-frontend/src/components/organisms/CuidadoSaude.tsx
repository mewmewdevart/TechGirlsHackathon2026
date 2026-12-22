import { HeartPulse, MapPin } from 'lucide-react';
import type { Guia } from '../../data/guias';
import { linkMapa } from '../../lib/local';
import { href } from '../../lib/router';
import type { Endereco } from '../../lib/types';
import { AvisoMapaOffline } from '../molecules/AvisoMapaOffline';
import { LinkBotao } from '../atoms/Botao';
import { AvisoSaude } from '../molecules/AvisoSaude';
import { BotaoOuvir } from '../molecules/BotaoOuvir';

const LUGARES = [
  { busca: 'UBS posto de saúde', rotulo: 'Posto de saúde (UBS)' },
  { busca: 'UPA pronto atendimento 24 horas', rotulo: 'UPA 24h' },
];

const mapa = (busca: string, endereco?: Endereco) =>
  endereco ? linkMapa(busca, endereco) : `https://www.google.com/maps/search/${encodeURIComponent(`${busca} perto de mim`)}`;

export function CuidadoSaude({ guia, endereco }: { guia: Guia; endereco?: Endereco }) {
  return (
    <section aria-labelledby="cuide-saude" className="flex flex-col gap-4 rounded-cartao border border-borda/80 bg-white p-5 shadow-cartao print:border-borda print:shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="cuide-saude" className="flex items-center gap-2 text-xl">
          <HeartPulse aria-hidden className="text-perigo" /> Cuide da saúde depois
        </h2>
        <BotaoOuvir rotulo="Ouvir" texto={() => `Cuide da saúde depois. ${guia.saude.join(' ')}`} />
      </div>
      <ul className="flex flex-col gap-2.5">
        {guia.saude.map((s) => (
          <li key={s} className="flex gap-2.5 text-tinta-2">
            <span aria-hidden className="mt-2 size-2 flex-none rounded-full bg-mato" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <a href={href('saude')} className="inline-flex min-h-8 w-fit items-center font-bold text-mar-forte underline print:hidden">
        Ver todos os sinais para procurar a UBS ou a UPA
      </a>
      <AvisoMapaOffline />
      <div className="flex flex-wrap gap-2 print:hidden">
        {LUGARES.map((l) => (
          <LinkBotao
            key={l.busca}
            href={mapa(l.busca, endereco)}
            target="_blank"
            rel="noopener noreferrer"
            variante="suave"
            tamanho="pequeno"
          >
            <MapPin aria-hidden size={16} /> {l.rotulo} perto de você
          </LinkBotao>
        ))}
      </div>
      <AvisoSaude compacto />
    </section>
  );
}
