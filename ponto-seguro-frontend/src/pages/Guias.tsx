import { ChevronRight, ExternalLink } from 'lucide-react';
import { LinkBotao } from '../components/atoms/Botao';
import { CartaoGuia } from '../components/molecules/CartaoGuia';
import { CartaoRisco } from '../components/molecules/CartaoRisco';
import { Fala } from '../components/molecules/Fala';
import { SaibaMais } from '../components/molecules/SaibaMais';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { linkOficial, ORIENTACOES_SP_SEMPRE_ALERTA } from '../data/defesaCivil';
import type { Guia } from '../data/guias';
import { guiasOrdenados, riscosOrdenados } from '../lib/plano';
import { href } from '../lib/router';
import type { Municipio } from '../lib/types';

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

/** `uf` é o estado da casa: os links oficiais levam à Defesa Civil de lá (SP vê o SP Sempre Alerta). */
export function Guias({ municipio, uf }: { municipio?: Municipio; uf?: string }) {
  const { relevantes, outros } = guiasOrdenados(municipio);
  const oficialPlano = linkOficial(uf, { planoFamiliar: true });
  const oficialGuias = linkOficial(uf);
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

      <section aria-labelledby="g-plano" className="rounded-cartao border border-mar-borda/70 bg-mar-suave p-5 shadow-cartao">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <h2 id="g-plano" className="text-lg text-tinta">Plano familiar de emergência</h2>
            <p className="text-sm text-tinta-2">
              Combine contatos, pontos de encontro e quem cuida de quem antes da emergência.
              {oficialPlano.sp && ' Orientação oficial do SP Sempre Alerta.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <LinkBotao href={href('plano')} tamanho="pequeno">
              Montar meu plano <ChevronRight aria-hidden size={16} />
            </LinkBotao>
            <LinkBotao href={oficialPlano.url} target="_blank" rel="noopener noreferrer" variante="secundario" tamanho="pequeno" aria-label={oficialPlano.rotulo}>
              {oficialPlano.rotuloCurto} <ExternalLink aria-hidden size={14} />
            </LinkBotao>
          </div>
        </div>
      </section>

      {oficialPlano.sp ? (
        <SaibaMais rotulo="Consultar as 12 orientações oficiais no portal SP Sempre Alerta (Defesa Civil SP)">
          <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {ORIENTACOES_SP_SEMPRE_ALERTA.map((item) => (
              <li key={item.slug}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-3 rounded-campo border border-borda/80 bg-white px-3 py-2 text-sm font-bold text-tinta no-underline shadow-cartao transition hover:border-mar-borda hover:bg-mar-suave/50 hover:shadow-cartao-alto"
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
      ) : (
        <p className="text-sm text-tinta-2">
          Os guias seguem as orientações da Defesa Civil de São Paulo (SP Sempre Alerta) e da Defesa Civil Nacional.{' '}
          <a href={oficialGuias.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-mar-forte underline">
            {oficialGuias.rotulo} <ExternalLink aria-hidden size={14} />
          </a>
        </p>
      )}
    </ModeloPagina>
  );
}
