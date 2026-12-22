import { Phone, ShieldCheck } from 'lucide-react';
import { href } from '../../lib/router';
import { LinkBotao } from '../atoms/Botao';

export function Rodape({ semMargemTopo = false }: { semMargemTopo?: boolean }) {
  return (
    <footer className={`${semMargemTopo ? 'mt-0' : 'mt-8 border-t border-borda-forte/60'} bg-areia-3 print:hidden`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-8 pb-32 text-sm text-tinta-2 sm:px-6 lg:pb-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="flex max-w-md flex-col gap-3">
            <a
              href={href('inicio')}
              aria-label="Ponto Seguro, ir para o início"
              className="inline-flex w-fit items-center gap-2.5 text-tinta no-underline"
            >
              <span
                aria-hidden
                className="size-10 flex-none bg-mar [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                style={{ maskImage: 'url(./logo.svg)', WebkitMaskImage: 'url(./logo.svg)' }}
              />
              <span className="flex flex-col leading-tight">
                <strong className="text-base text-tinta">Ponto Seguro</strong>
                <span className="text-xs text-tinta-2">Calma, nós temos um plano.</span>
              </span>
            </a>
            <p className="leading-relaxed text-tinta-2">
              Orientações de preparo para emergências climáticas. <strong className="text-tinta">Não substitui</strong> médico, posto de saúde nem a Defesa Civil.
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
            <a href={href('guias')} className="inline-flex min-h-11 items-center font-bold text-tinta no-underline hover:text-mar-forte hover:underline">
              O que fazer
            </a>
            <a href={href('fora')} className="inline-flex min-h-11 items-center font-bold text-tinta no-underline hover:text-mar-forte hover:underline">
              Fora de casa
            </a>
            <a href={href('saude')} className="inline-flex min-h-11 items-center font-bold text-tinta no-underline hover:text-mar-forte hover:underline">
              Quando procurar a UBS
            </a>
            <a href={href('acs')} className="inline-flex min-h-11 items-center font-bold text-tinta no-underline hover:text-mar-forte hover:underline">
              Agente de saúde
            </a>
            <a
              href={href('privacidade')}
              className="inline-flex min-h-11 items-center gap-1.5 font-bold text-mar-forte no-underline hover:text-mar hover:underline"
            >
              <ShieldCheck aria-hidden size={16} />
              Política de Privacidade
            </a>
            <LinkBotao href={href('emergencia')} variante="perigoSuave" tamanho="pequeno">
              <Phone aria-hidden size={15} />
              Emergência
            </LinkBotao>
          </nav>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-borda-forte/60 pt-4 text-xs text-tinta-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Criado para o <strong className="text-tinta-2">1º Hackathon Tech Girls</strong> · Saúde Pública (2026)
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href="https://mewmewdevart.com/links"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-tinta-2 underline decoration-borda-forte underline-offset-2 hover:text-mar-forte"
            >
              Larissa (@mewmewdevart)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
