import { href } from '../../lib/router';

export function Marca({ local }: { local?: string }) {
  return (
    <a className="flex min-w-0 items-center gap-2 text-tinta no-underline" href={href('inicio')} aria-label="Meu Ponto Seguro, ir para Minha casa">
      <img src="./icon.svg" alt="" width={32} height={32} className="flex-none" />
      <span className="flex min-w-0 flex-col leading-tight">
        <strong className="text-[15px] whitespace-nowrap sm:text-base">Meu Ponto Seguro</strong>
        {local && <small className="truncate text-xs text-tinta-3 lg:hidden">{local}</small>}
      </span>
    </a>
  );
}
