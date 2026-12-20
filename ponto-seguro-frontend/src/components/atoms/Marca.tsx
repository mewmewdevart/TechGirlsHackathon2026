import { cx } from '../../lib/cx';
import { href } from '../../lib/router';

/** textoClasse esconde o nome quando o topo fica apertado (muitos botões ou letra grande). O link continua com o nome falado. */
export function Marca({ local, textoClasse }: { local?: string; textoClasse?: string }) {
  return (
    <a className="flex min-w-0 items-center gap-2 text-tinta no-underline" href={href('inicio')} aria-label="Ponto Seguro, ir para Minha casa">
      <span
        aria-hidden
        className="size-12 flex-none bg-mar [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
        style={{ maskImage: 'url(./logo.svg)', WebkitMaskImage: 'url(./logo.svg)' }}
      />
      <span className={cx('flex min-w-0 flex-col leading-tight', textoClasse)}>
        <strong className="text-[15px] whitespace-nowrap sm:text-base">Ponto Seguro</strong>
        {local && <small className="truncate text-xs text-tinta-3 lg:hidden">{local}</small>}
      </span>
    </a>
  );
}
