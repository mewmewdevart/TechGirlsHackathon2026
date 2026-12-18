import { CartaoGuia } from '../components/molecules/CartaoGuia';
import { CartaoRisco } from '../components/molecules/CartaoRisco';
import { SaibaMais } from '../components/molecules/SaibaMais';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import type { Guia } from '../data/guias';
import { guiasOrdenados, riscosOrdenados } from '../lib/plano';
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

export function Guias({ municipio }: { municipio?: Municipio }) {
  const { relevantes, outros } = guiasOrdenados(municipio);
  return (
    <ModeloPagina titulo="O que fazer" subtitulo="Escolha a situação para ver o que fazer antes, durante e depois." largura="larga">
      {municipio && (
        <SaibaMais rotulo={`Riscos ${municipio.bairros.length ? `em ${municipio.nome}` : `na região ${municipio.regiao}`}: nível e época`}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {riscosOrdenados(municipio).map((r) => <CartaoRisco key={r.risco} risco={r} />)}
          </ul>
        </SaibaMais>
      )}
      {relevantes.length > 0 && <GradeGuias id="g-rel" titulo={`Mais prováveis em ${municipio?.nome}`} guias={relevantes} />}
      <GradeGuias id="g-out" titulo={relevantes.length > 0 ? 'Outras situações' : 'Todas as situações'} guias={outros} />
    </ModeloPagina>
  );
}
