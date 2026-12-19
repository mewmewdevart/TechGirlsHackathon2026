import { ShieldCheck } from 'lucide-react';
import type { AlertaOficial, SituacaoInmet } from '../../lib/inmet';
import { Cartao } from '../atoms/Cartao';
import { CartaoAlertaOficial } from '../molecules/CartaoAlertaOficial';

type Props = {
  oficiais: { estado: SituacaoInmet['estado']; alertas: AlertaOficial[] };
  cidade: string;
};

export function CartaoAvisos({ oficiais, cidade }: Props) {
  const temOficiais = oficiais.alertas.length > 0;

  return (
    <Cartao as="section" aria-labelledby="avisos-titulo" className="flex flex-col gap-3">
      <h2 id="avisos-titulo" className="text-lg">{temOficiais ? 'Atenção nos próximos dias' : 'Próximos dias sem susto'}</h2>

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
      ) : (
        <p className="text-tinta-2">
          {oficiais.estado === 'carregando' ? 'Buscando alertas oficiais do INMET…' : 'Os alertas oficiais aparecem quando houver internet.'}
        </p>
      )}

      <p className="text-xs text-tinta-3">
        Fonte oficial: INMET. Em emergência, ligue <strong className="text-tinta">199</strong> ou <strong className="text-tinta">193</strong>, ou envie seu CEP por SMS para{' '}
        <strong className="text-tinta">40199</strong>.
      </p>
    </Cartao>
  );
}
