import type { AvisoTempo, SituacaoClima } from '../../lib/clima';
import { Cartao } from '../atoms/Cartao';
import { ListaAvisos } from '../molecules/ListaAvisos';

export function CartaoAvisos({ s, avisos }: { s: SituacaoClima; avisos: AvisoTempo[] }) {
  return (
    <Cartao as="section" aria-labelledby="avisos-titulo" className="flex flex-col gap-3">
      <h2 id="avisos-titulo" className="text-lg">{avisos.length ? 'Atenção nos próximos dias' : 'Próximos dias sem susto'}</h2>
      {!s.clima ? (
        <p className="text-tinta-2">{s.estado === 'carregando' ? 'Buscando a previsão…' : 'A previsão aparece quando houver internet.'}</p>
      ) : avisos.length ? (
        <ListaAvisos avisos={avisos} />
      ) : (
        <p className="text-tinta-2">Nada fora do comum na previsão dos próximos 8 dias.</p>
      )}
      <p className="text-xs text-tinta-3">
        Tirado da previsão do tempo, não é aviso oficial. Para receber os avisos da Defesa Civil, mande seu CEP por SMS para{' '}
        <strong className="text-tinta">40199</strong>.
      </p>
    </Cartao>
  );
}
