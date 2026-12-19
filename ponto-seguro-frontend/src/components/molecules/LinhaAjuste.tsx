import type { ReactNode } from 'react';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import { cx } from '../../lib/cx';

const base = 'group flex min-h-16 w-full items-center gap-3.5 px-5 py-3 text-left text-tinta no-underline';

function Conteudo({ icone: Icone, titulo, detalhe, perigo }: { icone: LucideIcon; titulo: ReactNode; detalhe?: ReactNode; perigo?: boolean }) {
  return (
    <>
      <Icone aria-hidden size={20} className={cx('flex-none', perigo ? 'text-perigo' : 'text-mar-forte')} />
      <span className="flex min-w-0 flex-1 flex-col">
        <strong className={cx(perigo && 'text-perigo')}>{titulo}</strong>
        {detalhe && <span className="text-sm text-tinta-2">{detalhe}</span>}
      </span>
    </>
  );
}

interface Props {
  icone: LucideIcon;
  titulo: ReactNode;
  detalhe?: ReactNode;
  perigo?: boolean;
}

export function LinhaAjusteBotao({ onClick, ...props }: Props & { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cx(base, 'hover:bg-areia-2')}>
      <Conteudo {...props} />
      {!props.perigo && <ChevronRight aria-hidden size={18} className="flex-none text-tinta-3 transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
}

export function LinhaAjusteLink({ href, ...props }: Props & { href: string }) {
  return (
    <a href={href} className={cx(base, 'hover:bg-areia-2')}>
      <Conteudo {...props} />
      <ChevronRight aria-hidden size={18} className="flex-none text-tinta-3 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

export function LinhaAjusteInfo({ ok, ...props }: Props & { ok?: boolean }) {
  return (
    <div className={cx(base, ok && 'text-mato [&_strong]:text-mato [&_svg]:text-mato')}>
      <Conteudo {...props} />
    </div>
  );
}
