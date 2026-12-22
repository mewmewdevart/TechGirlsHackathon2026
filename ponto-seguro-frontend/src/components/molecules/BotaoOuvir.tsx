import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { cx } from '../../lib/cx';
import { estaFalando, falaSuportada, falar, pararDeFalar, useFalando } from '../../lib/fala';
import { classesBotao } from '../atoms/estilos';

let contador = 0;

export function BotaoOuvir({ texto, rotulo = 'Ouvir', compacto = false }: { texto: string | (() => string); rotulo?: string; compacto?: boolean }) {
  const [id] = useState(() => `ouvir-${++contador}`);
  const falando = useFalando(id);

  useEffect(() => () => {
    if (estaFalando(id)) pararDeFalar();
  }, [id]);

  if (!falaSuportada) return null;
  return (
    <button
      type="button"
      onClick={() => (falando ? pararDeFalar() : falar(typeof texto === 'function' ? texto() : texto, id))}
      aria-pressed={falando}
      aria-label={falando ? 'Parar de ouvir' : rotulo}
      className={
        compacto
          ? cx(
              'inline-flex size-10 flex-none items-center justify-center rounded-full font-bold transition active:scale-[0.97] print:hidden',
              falando ? 'animate-pulsar bg-mar text-white hover:bg-mar-forte' : 'text-mar-forte hover:bg-mar-suave',
            )
          : classesBotao(falando ? 'primario' : 'suave', 'pequeno', cx('flex-none print:hidden', falando && 'animate-pulsar'))
      }
    >
      {falando ? <Square aria-hidden size={14} fill="currentColor" strokeWidth={0} className="rounded-[2px]" /> : <Volume2 aria-hidden size={18} />}
      {!compacto && <span>{falando ? 'Parar' : rotulo}</span>}
    </button>
  );
}
