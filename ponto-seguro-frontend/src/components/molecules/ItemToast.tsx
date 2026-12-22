import { AlertCircle, CheckCircle2, Info, Undo2, X } from 'lucide-react';
import { cx } from '../../lib/cx';
import { fecharToast, pausarToast, retomarToast, type Toast } from '../../lib/toast';

const ICONE = { sucesso: CheckCircle2, info: Info, erro: AlertCircle };
const TOM = {
  sucesso: 'bg-mato-suave text-mato',
  info: 'bg-mar-suave text-mar-forte',
  erro: 'bg-perigo-suave text-perigo',
};

export function ItemToast({ toast }: { toast: Toast }) {
  const Icone = ICONE[toast.tipo];
  return (
    <div
      onMouseEnter={() => pausarToast(toast.id)}
      onMouseLeave={() => retomarToast(toast.id)}
      onFocus={() => pausarToast(toast.id)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) retomarToast(toast.id);
      }}
      className="pointer-events-auto flex w-full animate-descer items-center gap-3 rounded-cartao border border-borda/80 bg-white py-2.5 pr-2.5 pl-3.5 text-tinta shadow-flutuante"
    >
      <span aria-hidden className={cx('grid size-8 flex-none place-items-center rounded-full', TOM[toast.tipo])}>
        <Icone size={17} />
      </span>
      <span className="flex-1 py-1 text-sm leading-snug font-medium text-tinta">{toast.texto}</span>
      {toast.acao && (
        <button
          type="button"
          onClick={() => {
            toast.acao!.fn();
            fecharToast(toast.id);
          }}
          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-mar-suave px-3.5 text-xs font-bold text-mar-forte transition hover:bg-mar-borda/60 active:scale-[0.97]"
        >
          {toast.acao.rotulo === 'Desfazer' && <Undo2 aria-hidden size={14} />}
          {toast.acao.rotulo}
        </button>
      )}
      <button
        type="button"
        onClick={() => fecharToast(toast.id)}
        aria-label="Fechar aviso"
        className="grid size-9 flex-none place-items-center rounded-full text-tinta-3 transition hover:bg-areia-2 hover:text-tinta"
      >
        <X aria-hidden size={16} />
      </button>
    </div>
  );
}
