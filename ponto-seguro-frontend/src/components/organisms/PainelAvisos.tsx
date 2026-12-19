import { useRef } from 'react';
import { Bell, X } from 'lucide-react';
import { useAlertasDaCasa } from '../../hooks/useAlertasDaCasa';
import { avisosDoTempo, useClima } from '../../lib/clima';
import type { Perfil } from '../../lib/types';
import { BotaoIcone } from '../atoms/BotaoIcone';
import { Dialogo } from '../atoms/Dialogo';
import { CartaoAlertaOficial } from '../molecules/CartaoAlertaOficial';
import { ListaAvisos } from '../molecules/ListaAvisos';

export function BotaoAvisos({ perfil }: { perfil: Perfil }) {
  const clima = useClima(perfil);
  const avisos = clima.clima ? avisosDoTempo(clima.clima) : [];
  const { alertas } = useAlertasDaCasa(perfil);
  const total = avisos.length + alertas.length;
  const dialogo = useRef<HTMLDialogElement>(null);
  const fechar = () => dialogo.current?.close();

  return (
    <>
      <BotaoIcone tom="topo" rotulo={total ? `Avisos do tempo: ${total}` : 'Avisos do tempo: nenhum'} onClick={() => dialogo.current?.showModal()}>
        <Bell aria-hidden size={20} />
        {total > 0 && (
          <span aria-hidden className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-dourado text-xs font-bold text-noite ring-2 ring-areia">
            {total}
          </span>
        )}
      </BotaoIcone>
      <Dialogo ref={dialogo} lado="direita" aria-labelledby="avisos-painel-titulo">
        <div className="flex flex-col gap-4 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-6">
          <div className="flex items-center justify-between">
            <h2 id="avisos-painel-titulo" className="text-xl">Avisos do tempo</h2>
            <BotaoIcone rotulo="Fechar" onClick={fechar}>
              <X aria-hidden size={20} />
            </BotaoIcone>
          </div>
          <div className="flex flex-col gap-3" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) fechar(); }}>
            {alertas.map((a) => <CartaoAlertaOficial key={a.id} alerta={a} />)}
            {!clima.clima ? (
              <p className="text-tinta-2">{clima.estado === 'carregando' ? 'Buscando a previsão…' : 'Sem internet: os avisos aparecem quando conectar.'}</p>
            ) : avisos.length ? (
              <ListaAvisos avisos={avisos} />
            ) : (
              <p className="text-tinta-2">Nada fora do comum nos próximos 8 dias.</p>
            )}
          </div>
          <p className="text-xs text-tinta-3">
            Alertas oficiais: INMET. Os outros avisos são calculados pela previsão do Open-Meteo e não são oficiais. Para os alertas da Defesa Civil, mande seu CEP por SMS para{' '}
            <strong className="text-tinta">40199</strong>.
          </p>
        </div>
      </Dialogo>
    </>
  );
}
