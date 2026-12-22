import { HeartPulse, Info, MapPin, Navigation } from 'lucide-react';
import { AvisoMapaOffline } from '../components/molecules/AvisoMapaOffline';
import { BotaoEmergencia } from '../components/molecules/BotaoEmergencia';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { CartaoPosto } from '../components/molecules/CartaoPosto';
import { Fala } from '../components/molecules/Fala';
import { LinkLista } from '../components/molecules/LinkLista';
import { CanaisAlertasOficiais } from '../components/organisms/CanaisAlertasOficiais';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { ALERTAS_DEFESA_CIVIL } from '../data/defesaCivil';
import { NUMEROS_EMERGENCIA, NUMEROS_INFORMACAO } from '../data/guias';
import { linkMapa } from '../lib/local';
import { guiasOrdenados, postosPorDistancia } from '../lib/plano';
import { href } from '../lib/router';
import type { Municipio, Perfil } from '../lib/types';

const BUSCAS_MAPA = [
  { busca: 'UBS posto de saúde', rotulo: 'Posto de saúde (UBS)', detalhe: 'Para vacina, remédios e consultas' },
  { busca: 'UPA pronto atendimento 24 horas', rotulo: 'UPA 24h', detalhe: 'Para febre alta, dor forte ou machucado. Abre dia e noite.' },
  { busca: 'abrigo Defesa Civil', rotulo: 'Abrigos', detalhe: 'Pergunte também no 199' },
];

const numerosEmVoz = () =>
  NUMEROS_EMERGENCIA.map((n) => `${n.nome}: ${n.numero.split('').join(' ')}. ${n.descricao}.`).join(' ') +
  ' Ao ligar, diga o que aconteceu e o endereço onde você está.';

export function Emergencia({ municipio, perfil }: { municipio?: Municipio; perfil?: Perfil }) {
  const { relevantes, outros } = guiasOrdenados(municipio);
  const postos = perfil && municipio ? postosPorDistancia(perfil, municipio) : [];
  const perto = [postos.find((p) => p.aberto24h), postos.find((p) => p.tipo === 'Abrigo')].filter((p) => p !== undefined);

  return (
    <ModeloPagina
      titulo="Emergência"
      subtitulo="Se alguém corre risco de vida, ligue agora."
      acoes={<BotaoOuvir rotulo="Ouvir os números" texto={numerosEmVoz} />}
    >
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3">
        {NUMEROS_EMERGENCIA.map((n) => (
          <li key={n.numero}>
            <BotaoEmergencia numero={n.numero} nome={n.nome} descricao={n.descricao} />
          </li>
        ))}
      </ul>

      <ul>
        <LinkLista
          href={href('fora')}
          icone={Navigation}
          titulo="Está na rua, no carro ou no transporte?"
          detalhe="Veja o que fazer agora e descubra onde você está pelo GPS"
        />
      </ul>
      <ul>
        <LinkLista
          href={href('saude')}
          icone={HeartPulse}
          titulo="Quando procurar a UBS ou a UPA"
          detalhe="Febre depois da enchente, diarreia, calor forte, falta de ar: veja aonde ir"
        />
      </ul>

      <Fala pose="telefone" tamanho={64} titulo="Ao ligar:">
        Diga o que aconteceu e o endereço onde você está. Não desligue antes de a pessoa do outro lado pedir.
      </Fala>

      {(perto.length > 0 || perfil) && (
        <section aria-labelledby="perto" className="flex flex-col gap-3">
          <h2 id="perto" className="text-xl">Perto de você</h2>
          {perto.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {perto.map((p) => <CartaoPosto key={p.id} posto={p} />)}
            </div>
          )}
          {perfil && postos.length === 0 && <AvisoMapaOffline />}
          {perfil && postos.length === 0 && (
            <ul className="flex flex-col gap-2">
              {BUSCAS_MAPA.map((b) => (
                <LinkLista key={b.busca} externo icone={MapPin} href={linkMapa(b.busca, perfil.endereco)} titulo={b.rotulo} detalhe={`${b.detalhe} · abre o mapa`} />
              ))}
            </ul>
          )}
        </section>
      )}

      <section aria-labelledby="agora" className="flex flex-col gap-3">
        <h2 id="agora" className="text-xl">O que está acontecendo agora?</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[...relevantes, ...outros].map((g) => <LinkLista key={g.id} href={href(`guias/${g.id}`)} titulo={g.titulo} />)}
        </ul>
      </section>

      <CanaisAlertasOficiais cep={perfil?.endereco.cep} uf={perfil?.endereco.uf} />

      <section aria-labelledby="info" className="flex flex-col gap-3">
        <h2 id="info" className="text-xl">Informação (não é emergência)</h2>
        <ul className="flex flex-col gap-2">
          {/* O SMS 40199 já tem cartão próprio nos canais oficiais logo acima. */}
          {NUMEROS_INFORMACAO.filter((n) => n.numero !== ALERTAS_DEFESA_CIVIL.sms.numero).map((n) => (
            <li key={n.numero} className="flex items-start gap-2.5 text-tinta-2">
              <Info aria-hidden size={18} className="mt-0.5 flex-none text-mar" />
              <span>
                <strong className="text-tinta">
                  {n.numero} · {n.nome}
                </strong>{' '}
                — {n.descricao}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </ModeloPagina>
  );
}
