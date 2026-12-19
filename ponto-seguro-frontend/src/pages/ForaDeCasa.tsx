import { useEffect, useRef, useState } from 'react';
import { Building, Car, CloudLightning, CloudRain, Footprints, Mountain, TrainFront, Wind } from 'lucide-react';
import { Cartao } from '../components/atoms/Cartao';
import { AvisoSaude } from '../components/molecules/AvisoSaude';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { EscolhaGrande } from '../components/molecules/EscolhaGrande';
import { Fonte } from '../components/molecules/Fonte';
import { LinkLista } from '../components/molecules/LinkLista';
import { ListaPassos } from '../components/molecules/ListaPassos';
import { LigarRapido } from '../components/organisms/LigarRapido';
import { OndeEstou } from '../components/organisms/OndeEstou';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { LUGARES, PASSOS_FORA, SITUACOES, type LugarId, type SituacaoId } from '../data/foraDeCasa';
import { GUIAS, REVISADO_EM } from '../data/guias';
import { href } from '../lib/router';

const ICONE_LUGAR = { pe: Footprints, carro: Car, transporte: TrainFront, predio: Building } as const;
const ICONE_SITUACAO = { agua: CloudRain, temporal: Wind, raios: CloudLightning, terra: Mountain } as const;

const semMovimento = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function ForaDeCasa() {
  const [lugar, setLugar] = useState<LugarId | null>(null);
  const [situacao, setSituacao] = useState<SituacaoId | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const situacaoInfo = SITUACOES.find((s) => s.id === situacao);
  const passos = lugar && situacao ? PASSOS_FORA[situacao][lugar] : null;
  const guia = situacaoInfo ? GUIAS.find((g) => g.id === situacaoInfo.guia) : undefined;
  const lugarInfo = LUGARES.find((l) => l.id === lugar);

  // Quando as duas respostas estão dadas, leva a pessoa direto para os passos.
  useEffect(() => {
    if (!lugar || !situacao) return;
    titulo.current?.scrollIntoView({ behavior: semMovimento() ? 'auto' : 'smooth', block: 'start' });
    titulo.current?.focus({ preventScroll: true });
  }, [lugar, situacao]);

  return (
    <ModeloPagina titulo="Estou fora de casa" subtitulo="Toque onde você está e o que está acontecendo. O app mostra o que fazer agora." voltar="emergencia">
      <LigarRapido numeros={situacaoInfo?.ligar ?? ['193', '192', '199']} />

      <section aria-labelledby="pergunta-lugar" className="flex flex-col gap-3">
        <h2 id="pergunta-lugar" className="text-xl">1. Onde você está agora?</h2>
        <EscolhaGrande rotulo="Onde você está" valor={lugar} onChange={setLugar} opcoes={LUGARES.map((l) => ({ ...l, icone: ICONE_LUGAR[l.id] }))} />
      </section>

      <section aria-labelledby="pergunta-situacao" className="flex flex-col gap-3">
        <h2 id="pergunta-situacao" className="text-xl">2. O que está acontecendo?</h2>
        <EscolhaGrande rotulo="O que está acontecendo" valor={situacao} onChange={setSituacao} opcoes={SITUACOES.map((s) => ({ ...s, icone: ICONE_SITUACAO[s.id] }))} />
      </section>

      {passos && situacaoInfo && lugarInfo ? (
        <Cartao as="section" aria-labelledby="fazer-agora" className="flex scroll-mt-24 flex-col gap-4 border-2 border-mar">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="fazer-agora" ref={titulo} tabIndex={-1} className="text-xl outline-none">
              O que fazer agora: {situacaoInfo.rotulo.toLowerCase()}, {lugarInfo.rotulo.toLowerCase()}
            </h2>
            <BotaoOuvir rotulo="Ouvir os passos" texto={() => passos.map((p, i) => `${i + 1}. ${p}`).join(' ')} />
          </div>
          <ListaPassos passos={passos} />
          {guia && (
            <ul>
              <LinkLista href={href(`guias/${guia.id}`)} titulo={`Guia completo: ${guia.titulo}`} detalhe="Sinais de perigo e cuidados com a saúde depois" />
            </ul>
          )}
        </Cartao>
      ) : (
        <p className="rounded-md bg-areia-2 px-4 py-3 text-tinta-2">
          {lugar || situacao ? 'Falta só uma resposta para ver os passos.' : 'Em perigo de vida? Não espere: ligue 193 ou 192 agora.'}
        </p>
      )}

      <OndeEstou />

      <AvisoSaude compacto />
      <Fonte
        fontes={['Defesa Civil Nacional (MIDR): orientações gerais de prevenção', 'Defesa Civil do Estado de São Paulo, SP Sempre Alerta: orientações à população']}
        revisado={REVISADO_EM}
      />
    </ModeloPagina>
  );
}
