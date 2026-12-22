import { useState } from 'react';
import { ChevronDown, Copy, ExternalLink, Loader2, LocateFixed, MapPinned, MessageSquare, ShieldCheck } from 'lucide-react';
import { ROTEIRO_LIGACAO } from '../../data/foraDeCasa';
import { useAlertasOficiais } from '../../lib/inmet';
import {
  descreverPrecisao,
  formatarPosicao,
  linkMapaPosicao,
  linkSmsPosicao,
  MENSAGEM_ERRO,
  posicaoEmVoz,
  usePosicao,
  type Posicao,
} from '../../lib/posicao';
import { avisar } from '../../lib/toast';
import { Botao, LinkBotao } from '../atoms/Botao';
import { Cartao } from '../atoms/Cartao';
import { Mascote } from '../atoms/Mascote';
import { AlertasCarregando } from '../molecules/AlertasCarregando';
import { AvisoDesatualizado } from '../molecules/AvisoDesatualizado';
import { AvisoMapaOffline } from '../molecules/AvisoMapaOffline';
import { BotaoOuvir } from '../molecules/BotaoOuvir';
import { CartaoAlertaOficial } from '../molecules/CartaoAlertaOficial';

/** Alertas oficiais do INMET que valem para o ponto onde a pessoa está agora (filtro feito no aparelho). */
function AlertasAqui({ posicao }: { posicao: Posicao }) {
  const { estado, alertas, buscadoEm } = useAlertasOficiais({ coords: { lat: posicao.lat, lng: posicao.lng } });
  return (
    <section aria-labelledby="alertas-aqui" className="flex flex-col gap-2.5">
      <h3 id="alertas-aqui" className="text-lg">Alertas oficiais para onde você está</h3>
      <AvisoDesatualizado quando={buscadoEm} deQue="dos alertas oficiais" falhou={estado === 'offline'} />
      {alertas.length > 0 ? (
        alertas.map((a) => <CartaoAlertaOficial key={a.id} alerta={a} />)
      ) : estado === 'pronto' ? (
        <p className="flex items-start gap-2 rounded-md bg-mato-suave px-3 py-2 text-sm text-mato">
          <ShieldCheck aria-hidden size={18} className="mt-0.5 flex-none" />
          <span>Nenhum alerta oficial do INMET para este ponto agora. Se você vê perigo, siga os passos acima mesmo assim.</span>
        </p>
      ) : estado === 'carregando' ? (
        <AlertasCarregando />
      ) : (
        <p className="text-sm text-tinta-2">Os alertas oficiais aparecem quando houver internet.</p>
      )}
    </section>
  );
}

export function OndeEstou() {
  const { situacao, localizar, simular } = usePosicao();
  const [mostrarRoteiro, setMostrarRoteiro] = useState(false);

  const copiar = async (p: Posicao) => {
    try {
      await navigator.clipboard.writeText(formatarPosicao(p));
      avisar('Localização copiada.');
    } catch {
      avisar('Não deu para copiar. Leia os números na tela.', { tipo: 'erro' });
    }
  };

  return (
    <Cartao as="section" aria-labelledby="onde-estou" className="flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 id="onde-estou" className="text-xl">Não sabe onde está?</h2>
          <p className="text-tinta-2">O GPS do celular funciona mesmo sem internet. A localização aparece só aqui na tela: o app não guarda nem envia.</p>
        </div>
        <Mascote pose="mapa" tamanho={64} />
      </div>

      {situacao.estado !== 'pronto' && (
        <div className="flex flex-wrap gap-2">
          <Botao tamanho="grande" onClick={localizar} disabled={situacao.estado === 'buscando'}>
            {situacao.estado === 'buscando' ? <Loader2 aria-hidden size={20} className="animate-spin" /> : <LocateFixed aria-hidden size={20} />}
            {situacao.estado === 'buscando' ? 'Procurando…' : 'Mostrar onde estou'}
          </Botao>
          <Botao variante="fantasma" onClick={simular}>
            <MapPinned aria-hidden size={18} /> Simular (demonstração)
          </Botao>
        </div>
      )}

      <div aria-live="polite" className="flex flex-col gap-4">
        {situacao.estado === 'erro' && (
          <p role="alert" className="rounded-md bg-perigo-suave px-4 py-3 text-perigo-forte">{MENSAGEM_ERRO[situacao.motivo]}</p>
        )}

        {situacao.estado === 'pronto' && (
          <>
            <div className="flex flex-col gap-1 rounded-md bg-mar-suave p-4">
              <span className="text-sm font-bold text-mar-forte">
                {situacao.posicao.simulada ? 'Posição simulada (centro de Porto Alegre, só para demonstração)' : 'Você está aqui'}
              </span>
              <span className="font-mono text-2xl font-bold tracking-tight break-all text-tinta sm:text-3xl">{formatarPosicao(situacao.posicao)}</span>
              <span className="text-sm text-tinta-2">{descreverPrecisao(situacao.posicao.precisao)}</span>
              <span className="text-sm text-tinta-2">
                Esses números marcam o seu lugar no mapa. Leia para o atendente do 193 ou mande por SMS.
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <LinkBotao href={linkSmsPosicao(situacao.posicao)} variante="primario" tamanho="pequeno">
                <MessageSquare aria-hidden size={16} /> Mandar por SMS
              </LinkBotao>
              <BotaoOuvir rotulo="Ouvir os números" texto={() => posicaoEmVoz(situacao.posicao)} />
              <Botao variante="secundario" tamanho="pequeno" onClick={() => void copiar(situacao.posicao)}>
                <Copy aria-hidden size={16} /> Copiar
              </Botao>
              <LinkBotao href={linkMapaPosicao(situacao.posicao)} target="_blank" rel="noopener noreferrer" variante="secundario" tamanho="pequeno">
                <ExternalLink aria-hidden size={16} /> Ver no mapa
              </LinkBotao>
              <Botao variante="fantasma" tamanho="pequeno" onClick={localizar}>
                <LocateFixed aria-hidden size={16} /> Atualizar
              </Botao>
            </div>
            <p className="text-sm text-tinta-2">SMS funciona sem internet: escolha alguém da família e envie. O atendente do 193 também entende esses números.</p>
            <AvisoMapaOffline />
            <AlertasAqui posicao={situacao.posicao} />
          </>
        )}
      </div>

      <div className="border-t border-borda pt-4">
        <button
          type="button"
          aria-expanded={mostrarRoteiro}
          aria-controls="roteiro-ligacao"
          onClick={() => setMostrarRoteiro((v) => !v)}
          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-mar-forte underline"
        >
          <ChevronDown aria-hidden size={18} className={mostrarRoteiro ? 'rotate-180 transition-transform' : 'transition-transform'} />
          {mostrarRoteiro ? 'Esconder' : 'O que dizer ao ligar 193 ou 192'}
        </button>
        {mostrarRoteiro && (
          <ol id="roteiro-ligacao" className="mt-2 flex list-decimal flex-col gap-1.5 pl-5 text-tinta-2 marker:font-bold marker:text-mar">
            {ROTEIRO_LIGACAO.map((r) => <li key={r}>{r}</li>)}
          </ol>
        )}
      </div>
    </Cartao>
  );
}
