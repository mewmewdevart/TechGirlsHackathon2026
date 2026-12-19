import { useEffect } from 'react';
import { Carregando, Osso } from '../components/atoms/Esqueleto';
import { AlertasCarregando } from '../components/molecules/AlertasCarregando';
import { AvisoDesatualizado } from '../components/molecules/AvisoDesatualizado';
import { CartaoAlertaOficial } from '../components/molecules/CartaoAlertaOficial';
import { ListaAvisos } from '../components/molecules/ListaAvisos';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { useAvisos } from '../hooks/useAvisos';
import { marcarComoLidos } from '../lib/avisosLidos';
import type { Perfil } from '../lib/types';
import { Fala } from '../components/molecules/Fala';

export function Avisos({ perfil }: { perfil: Perfil }) {
  const { clima, oficiais, avisos, ids } = useAvisos(perfil);
  const chave = ids.join('|');

  // Abrir esta página conta como "visto": o número no sino some até chegar um aviso novo.
  useEffect(() => {
    if (chave) marcarComoLidos(chave.split('|'));
  }, [chave]);

  return (
    <ModeloPagina titulo="Avisos do tempo" subtitulo="Alertas oficiais e o que a previsão mostra para os próximos dias." voltar="inicio">
      <div className="flex flex-col gap-3">
        <AvisoDesatualizado quando={oficiais.buscadoEm} deQue="dos alertas oficiais" falhou={oficiais.estado === 'offline'} />
        {oficiais.alertas.map((a) => <CartaoAlertaOficial key={a.id} alerta={a} />)}
        {!oficiais.alertas.length && oficiais.estado === 'carregando' && <AlertasCarregando />}
        <AvisoDesatualizado quando={clima.clima?.buscadoEm} deQue="da previsão" falhou={clima.estado === 'offline' || clima.estado === 'erro'} />
        {!clima.clima ? (
          clima.estado === 'carregando' ? (
            <Carregando texto="Carregando os avisos do tempo…" className="flex flex-col gap-2.5">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-start gap-3 rounded-cartao border border-borda/80 bg-white px-3.5 py-3 shadow-cartao">
                  <Osso className="size-5 flex-none rounded-full" />
                  <span className="flex flex-1 flex-col gap-2">
                    <Osso className="h-4 w-40" />
                    <Osso className="h-3 w-full" />
                  </span>
                </div>
              ))}
            </Carregando>
          ) : (
            <p className="text-tinta-2">Sem internet. Os avisos aparecem quando você conectar.</p>
          )
        ) : avisos.length ? (
          <ListaAvisos avisos={avisos} />
        ) : (
          !oficiais.alertas.length && (
            <Fala pose="guarda-chuva" tamanho={64} titulo="Nada fora do comum nos próximos 8 dias.">
              Aproveite a calma para revisar a mochila e o plano da família.
            </Fala>
          )
        )}
      </div>
      <p className="text-sm text-tinta-3">
        Os alertas oficiais vêm do INMET. Os outros avisos são calculados pelo app com a previsão do Open-Meteo e não são oficiais. Para receber os alertas da Defesa
        Civil por SMS, mande o seu CEP para <strong className="text-tinta">40199</strong>.
      </p>
    </ModeloPagina>
  );
}
