import { ShieldCheck } from 'lucide-react';
import type { AlertaOficial, SituacaoInmet } from '../../lib/inmet';
import { Cartao } from '../atoms/Cartao';
import { AlertasCarregando } from '../molecules/AlertasCarregando';
import { AvisoDesatualizado } from '../molecules/AvisoDesatualizado';
import { CartaoAlertaOficial } from '../molecules/CartaoAlertaOficial';
import { CanaisAlertasOficiais } from './CanaisAlertasOficiais';

type Props = {
  oficiais: { estado: SituacaoInmet['estado']; alertas: AlertaOficial[]; buscadoEm?: number | null };
  cidade: string;
  cep?: string;
  uf?: string;
};

export function CartaoAvisos({ oficiais, cidade, cep, uf }: Props) {
  const temOficiais = oficiais.alertas.length > 0;

  return (
    <Cartao as="section" aria-labelledby="avisos-titulo" className="flex flex-col gap-3">
      <h2 id="avisos-titulo" className="text-lg">{temOficiais ? 'Atenção nos próximos dias' : 'Próximos dias sem susto'}</h2>
      <AvisoDesatualizado quando={oficiais.buscadoEm} deQue="dos alertas oficiais" falhou={oficiais.estado === 'offline'} />

      {temOficiais ? (
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-bold tracking-wide text-tinta-2 uppercase">
            {oficiais.alertas.length === 1 ? `Alerta oficial para ${cidade}` : `Alertas oficiais para ${cidade}`}
          </h3>
          {oficiais.alertas.map((a) => (
            <CartaoAlertaOficial key={a.id} alerta={a} />
          ))}
        </div>
      ) : oficiais.estado === 'pronto' ? (
        <p className="flex items-start gap-2 rounded-md bg-mato-suave px-3 py-2 text-sm text-mato">
          <ShieldCheck aria-hidden size={18} className="mt-0.5 flex-none" />
          <span>Nenhum alerta oficial do INMET para a sua cidade agora.</span>
        </p>
      ) : oficiais.estado === 'carregando' ? (
        <AlertasCarregando />
      ) : (
        <p className="text-tinta-2">Os alertas oficiais aparecem quando houver internet.</p>
      )}

      <CanaisAlertasOficiais cep={cep} uf={uf} compacto />
    </Cartao>
  );
}
