import { ChevronRight, ExternalLink } from 'lucide-react';
import { CartaoGuia } from '../components/molecules/CartaoGuia';
import { CartaoRisco } from '../components/molecules/CartaoRisco';
import { SaibaMais } from '../components/molecules/SaibaMais';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import type { Guia } from '../data/guias';
import { ORIENTACOES_SP_SEMPRE_ALERTA, URL_PLANO_FAMILIAR_SP } from '../data/spSempreAlerta';
import { guiasOrdenados, riscosOrdenados } from '../lib/plano';
import { href } from '../lib/router';
import type { Municipio } from '../lib/types';
import { Fala } from '../components/molecules/Fala';

function GradeGuias({ id, titulo, guias }: { id: string; titulo: string; guias: Guia[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-xl">{titulo}</h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {guias.map((g) => <CartaoGuia key={g.id} guia={g} />)}
      </ul>
    </section>
  );
}

export function Guias({ municipio }: { municipio?: Municipio }) {
  const { relevantes, outros } = guiasOrdenados(municipio);
  return (
    <ModeloPagina titulo="O que fazer" subtitulo="Escolha a situação para ver o que fazer antes, durante e depois.">
      <Fala pose="guia" tamanho={64} titulo="Leia antes de precisar.">
        Na hora do perigo não dá tempo de ler. Comece pelos guias {municipio ? `mais prováveis em ${municipio.nome}` : 'da sua região'}.
      </Fala>
      {municipio && (
        <SaibaMais rotulo={`Riscos ${municipio.bairros.length ? `em ${municipio.nome}` : `na região ${municipio.regiao}`}: nível e época`}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {riscosOrdenados(municipio).map((r) => <CartaoRisco key={r.risco} risco={r} />)}
          </ul>
        </SaibaMais>
      )}
      {relevantes.length > 0 && <GradeGuias id="g-rel" titulo={`Mais prováveis em ${municipio?.nome}`} guias={relevantes} />}
      <GradeGuias id="g-out" titulo={relevantes.length > 0 ? 'Outras situações' : 'Todas as situações'} guias={outros} />

      <section aria-labelledby="g-plano" className="rounded-cartao bg-mar-suave p-5 shadow-cartao">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <h2 id="g-plano" className="text-lg text-tinta">Plano familiar de emergência</h2>
            <p className="text-sm text-tinta-2">
              Combine contatos, pontos de encontro e quem cuida de quem antes da emergência — orientação oficial do SP Sempre Alerta.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={href('plano')}
              className="inline-flex min-h-11 items-center gap-1 rounded-campo bg-mar px-4 py-2 text-sm font-bold text-white no-underline transition hover:bg-mar-forte"
            >
              Montar meu plano <ChevronRight aria-hidden size={16} />
            </a>
            <a
              href={URL_PLANO_FAMILIAR_SP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-campo bg-white px-3.5 py-2 text-sm font-bold text-mar-forte no-underline shadow-cartao transition hover:bg-areia"
            >
              Guia oficial <ExternalLink aria-hidden size={14} />
            </a>
          </div>
        </div>
      </section>

      <SaibaMais rotulo="Consultar as 12 orientações oficiais no portal SP Sempre Alerta (Defesa Civil SP)">
        <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {ORIENTACOES_SP_SEMPRE_ALERTA.map((item) => (
            <li key={item.slug}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-3 rounded-campo border border-borda bg-white px-3 py-2 text-sm font-bold text-tinta no-underline transition hover:border-mar-borda hover:bg-mar-suave/50"
              >
                <img
                  src={item.iconeUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 flex-none object-contain"
                />
                <span className="min-w-0 flex-1 leading-snug">{item.titulo}</span>
                <ExternalLink aria-hidden size={14} className="flex-none text-mar-forte" />
              </a>
            </li>
          ))}
        </ul>
      </SaibaMais>
    </ModeloPagina>
  );
}
