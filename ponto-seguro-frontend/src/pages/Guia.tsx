import { Siren } from 'lucide-react';
import { ImagemGuia } from '../components/atoms/ImagemGuia';
import { Fonte } from '../components/molecules/Fonte';
import { CuidadoSaude } from '../components/organisms/CuidadoSaude';
import { LigarRapido } from '../components/organisms/LigarRapido';
import { PassosGuia } from '../components/organisms/PassosGuia';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { GUIAS, guiaPorId, REVISADO_EM } from '../data/guias';
import { orientacaoSpPorGuiaId } from '../data/spSempreAlerta';
import { href } from '../lib/router';
import type { Endereco } from '../lib/types';
import { Mascote } from '../components/atoms/Mascote';

export function Guia({ id, endereco }: { id: string; endereco?: Endereco }) {
  const guia = guiaPorId(id);
  const orientacaoSp = guia ? orientacaoSpPorGuiaId(guia.id) : undefined;

  if (!guia) {
    return (
      <ModeloPagina titulo="Guia não encontrado">
        <Mascote pose="pensando" tamanho={72} />
        <p>
          Esse guia não existe ou mudou de endereço.{' '}
          <a href={href('guias')} className="font-bold text-mar-forte underline">Ver todos os guias</a>
        </p>
      </ModeloPagina>
    );
  }

  return (
    <ModeloPagina
      titulo={guia.titulo}
      subtitulo={guia.resumo}
      voltar="guias"
      ilustracao={
        <ImagemGuia id={guia.id} className="hidden h-28 w-37 rounded-cartao shadow-cartao sm:block" />
      }
    >
      <LigarRapido numeros={guia.ligar} />
      <PassosGuia guia={guia} />

      <section aria-labelledby="sinais" className="rounded-cartao border-2 border-perigo bg-perigo-suave p-5">
        <h2 id="sinais" className="flex items-center gap-2 text-xl text-perigo-forte">
          <Siren aria-hidden /> Procure ajuda na hora se:
        </h2>
        <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 marker:text-perigo">
          {guia.sinais.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section aria-labelledby="fique-alerta" className="rounded-cartao bg-alerta-suave p-5">
        <h2 id="fique-alerta" className="text-xl">Fique alerta</h2>
        <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-tinta-2 marker:text-alerta">
          {guia.alerta.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <CuidadoSaude guia={guia} endereco={endereco} />

      <Fonte
        fontes={guia.fontes}
        revisado={REVISADO_EM}
        urlOficial={orientacaoSp?.url}
        rotuloOficial={orientacaoSp ? `Ver orientação oficial: ${orientacaoSp.titulo} (SP Sempre Alerta)` : undefined}
      />

      <nav aria-label="Outros guias" className="flex flex-col gap-3 print:hidden">
        <h2 className="text-xl">Outros guias</h2>
        <ul className="flex flex-wrap gap-2">
          {GUIAS.filter((g) => g.id !== guia.id).map((g) => (
            <li key={g.id}>
              <a href={href(`guias/${g.id}`)} className="inline-flex min-h-11 items-center rounded-full border border-borda/80 bg-white px-4 text-sm font-bold text-tinta no-underline shadow-cartao transition hover:border-mar-borda hover:bg-mar-suave hover:shadow-cartao-alto">
                {g.titulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </ModeloPagina>
  );
}
