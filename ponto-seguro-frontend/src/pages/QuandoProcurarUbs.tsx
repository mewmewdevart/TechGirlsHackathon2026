import { ClipboardList, Hospital, MapPin, Siren } from 'lucide-react';
import { LinkBotao } from '../components/atoms/Botao';
import { AvisoMapaOffline } from '../components/molecules/AvisoMapaOffline';
import { AvisoSaude } from '../components/molecules/AvisoSaude';
import { Fonte } from '../components/molecules/Fonte';
import { CartaoSinalSaude } from '../components/organisms/CartaoSinalSaude';
import { LigarRapido } from '../components/organisms/LigarRapido';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { ICONE_SINAL } from '../lib/aparencia';
import { LEVAR_AO_POSTO, REVISADO_SAUDE_EM, SINAIS_SAUDE, sinaisOrdenados, type SinalSaude } from '../data/sinaisSaude';
import { linkMapa } from '../lib/local';
import { riscosDoMunicipio } from '../lib/plano';
import type { Endereco, Municipio } from '../lib/types';

const mapa = (busca: string, endereco?: Endereco) =>
  endereco ? linkMapa(busca, endereco) : `https://www.google.com/maps/search/${encodeURIComponent(`${busca} perto de mim`)}`;

function IconeSinal({ id, size = 16 }: { id: string; size?: number }) {
  const Icone = ICONE_SINAL[id] ?? Hospital;
  return <Icone aria-hidden size={size} className="flex-none text-mar" />;
}

function Grupo({ id, titulo, sinais }: { id: string; titulo: string; sinais: SinalSaude[] }) {
  if (!sinais.length) return null;
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-xl">{titulo}</h2>
      <ul className="flex flex-col gap-3">
        {sinais.map((s) => <CartaoSinalSaude key={s.id} sinal={s} />)}
      </ul>
    </section>
  );
}

/** Sinais de alerta de saúde depois de desastres climáticos, ligados ao posto de saúde (atenção primária do SUS). */
export function QuandoProcurarUbs({ municipio, endereco }: { municipio?: Municipio; endereco?: Endereco }) {
  const { daRegiao, outros } = sinaisOrdenados(municipio ? riscosDoMunicipio(municipio) : []);
  return (
    <ModeloPagina
      titulo="Quando procurar a UBS"
      subtitulo="Depois de enchente, calor, frio ou fumaça, veja os sinais que pedem ida ao posto de saúde e os que pedem UPA ou 192 na hora."
      voltar="emergencia"
    >
      <LigarRapido numeros={['192', '193']} />

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex gap-3 rounded-cartao border border-mar-borda/70 bg-mar-suave p-4">
          <Hospital aria-hidden className="mt-0.5 flex-none text-mar-forte" />
          <p className="text-tinta">
            <strong>UBS (posto de saúde):</strong> para sinais que precisam de cuidado, mas podem esperar o posto abrir. Vá no mesmo dia ou no dia
            seguinte. A UBS também dá soro, hipoclorito para limpar a água e vacina contra tétano.
          </p>
        </div>
        <div className="flex gap-3 rounded-cartao border border-perigo/30 bg-perigo-suave p-4">
          <Siren aria-hidden className="mt-0.5 flex-none text-perigo-forte" />
          <p className="text-tinta">
            <strong>UPA 24h ou 192 (SAMU):</strong> para sinais de perigo. Não espere: vá agora, a qualquer hora, ou ligue 192.
          </p>
        </div>
      </div>

      <nav aria-label="Ir para um problema de saúde" className="print:hidden">
        <ul className="flex flex-wrap gap-2">
          {[...daRegiao, ...outros].map((s) => (
            <li key={s.id}>
              <a
                href={`#sinal-${s.id}`}
                onClick={(e) => {
                  // O app usa o "#" para as páginas: rola até o cartão sem trocar de página.
                  e.preventDefault();
                  document.getElementById(`sinal-${s.id}`)?.scrollIntoView({ block: 'start' });
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-borda-forte bg-white px-3.5 text-sm font-bold text-tinta no-underline hover:border-mar hover:bg-mar-suave"
              >
                <IconeSinal id={s.id} />
                {s.titulo.split(' (')[0].split(':')[0]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {daRegiao.length > 0 && municipio && <Grupo id="s-regiao" titulo={`Mais prováveis em ${municipio.nome}`} sinais={daRegiao} />}
      <Grupo id="s-outros" titulo={daRegiao.length > 0 && municipio ? 'Outras situações' : 'Todas as situações'} sinais={daRegiao.length > 0 && municipio ? outros : SINAIS_SAUDE} />

      <section aria-labelledby="levar" className="flex flex-col gap-3 rounded-cartao border border-borda/80 bg-white p-5 shadow-cartao">
        <h2 id="levar" className="flex items-center gap-2 text-xl">
          <ClipboardList aria-hidden className="text-mar" /> O que levar ao posto
        </h2>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          {LEVAR_AO_POSTO.map((i) => (
            <li key={i} className="flex gap-2.5 text-tinta-2">
              <span aria-hidden className="mt-2 size-2 flex-none rounded-full bg-mato" />
              <span>{i}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-tinta-2">
          Não sabe qual é a sua UBS? Pergunte ao agente comunitário de saúde que visita a sua rua, ou ligue 136 (Disque Saúde, de graça).
        </p>
        <AvisoMapaOffline />
        <div className="flex flex-wrap gap-2 print:hidden">
          <LinkBotao href={mapa('UBS posto de saúde', endereco)} target="_blank" rel="noopener noreferrer" variante="suave" tamanho="pequeno">
            <MapPin aria-hidden size={16} /> Posto de saúde (UBS) perto de você
          </LinkBotao>
          <LinkBotao href={mapa('UPA pronto atendimento 24 horas', endereco)} target="_blank" rel="noopener noreferrer" variante="suave" tamanho="pequeno">
            <MapPin aria-hidden size={16} /> UPA 24h perto de você
          </LinkBotao>
        </div>
      </section>

      <AvisoSaude compacto />
      <Fonte fontes={[...new Set(SINAIS_SAUDE.map((s) => s.fonte))]} revisado={REVISADO_SAUDE_EM} />
    </ModeloPagina>
  );
}
