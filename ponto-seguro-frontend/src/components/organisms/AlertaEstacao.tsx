import { AlertTriangle, ExternalLink, TrendingUp } from 'lucide-react';
import { alertaDaRegiao } from '../../data/alertas';
import { canaisDefesaCivilPorUf } from '../../data/spSempreAlerta';
import { GUIA_DO_RISCO } from '../../lib/aparencia';
import { dataLonga, NOME_RISCO_CURTO } from '../../lib/format';
import { alertaVencido, riscosOrdenados } from '../../lib/plano';
import { href } from '../../lib/router';
import type { Municipio } from '../../lib/types';
import { Cartao } from '../atoms/Cartao';

export function AlertaEstacao({ municipio, uf }: { municipio: Municipio; uf?: string }) {
  const sazonal = alertaDaRegiao(municipio.regiao);
  if (!sazonal) return null;
  const vencida = alertaVencido(sazonal.alerta.publicadoEm, sazonal.alerta.validadeDias);
  const reforcados = riscosOrdenados(municipio).filter((r) => r.reforcadoPor).map((r) => r.risco);
  const regional = canaisDefesaCivilPorUf(uf);
  const linkOperacao = regional.operacaoElNino ?? {
    rotulo: `Acompanhar na ${regional.orgaoCurto}`,
    url: regional.portalUrl,
  };

  return (
    <Cartao as="section" aria-labelledby="estacao-titulo" className="flex flex-col gap-2.5">
      <h2 id="estacao-titulo" className="text-lg">{sazonal.alerta.titulo}</h2>
      <p className="text-tinta-2">{sazonal.efeito.texto}</p>
      {reforcados.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Fica mais provável na sua região">
          {reforcados.map((r) => (
            <li key={r}>
              <a href={href(`guias/${GUIA_DO_RISCO[r]}`)} className="inline-flex min-h-8 items-center gap-1 rounded-full bg-pessego-suave px-3 text-sm font-bold text-noite no-underline hover:bg-pessego">
                <TrendingUp aria-hidden size={14} /> {NOME_RISCO_CURTO[r]}
              </a>
            </li>
          ))}
        </ul>
      )}
      <a
        href={linkOperacao.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-mar-forte underline hover:text-mar"
      >
        {linkOperacao.rotulo}
        <ExternalLink aria-hidden size={14} className="flex-none" />
      </a>
      <p className="flex items-center gap-1 text-xs text-tinta-3">
        {vencida && (
          <>
            <AlertTriangle aria-hidden size={13} /> Pode estar desatualizado ·{' '}
          </>
        )}
        Publicado em {dataLonga(sazonal.alerta.publicadoEm)}
      </p>
    </Cartao>
  );
}
