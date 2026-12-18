import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { cx } from '../../lib/cx';
import { fecharToast, pausarToast, retomarToast, type Toast } from '../../lib/toast';

const ICONE = { sucesso: CheckCircle2, info: Info, erro: AlertCircle };
const COR = { sucesso: 'text-emerald-300', info: 'text-sky-300', erro: 'text-red-300' };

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
      className="pointer-events-auto flex w-full animate-subir items-center gap-3 rounded-2xl bg-noite py-2 pr-2 pl-4 text-white shadow-flutuante"
    >
      <Icone aria-hidden size={20} className={cx('flex-none', COR[toast.tipo])} />
      <span className="flex-1 py-1.5 text-sm">{toast.texto}</span>
      {toast.acao && (
        <button
          type="button"
          onClick={() => {
            toast.acao!.fn();
            fecharToast(toast.id);
          }}
          className="min-h-10 rounded-full px-3 text-sm font-bold text-pessego underline hover:bg-white/10"
        >
          {toast.acao.rotulo}
        </button>
      )}
      <button type="button" onClick={() => fecharToast(toast.id)} aria-label="Fechar aviso" className="grid size-10 flex-none place-items-center rounded-full hover:bg-white/10">
        <X aria-hidden size={16} />
      </button>
    </div>
  );
}
