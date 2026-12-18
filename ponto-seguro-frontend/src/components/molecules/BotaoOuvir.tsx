import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { cx } from '../../lib/cx';
import { estaFalando, falaSuportada, falar, pararDeFalar, useFalando } from '../../lib/fala';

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
      className={cx(
        'inline-flex flex-none items-center justify-center gap-1.5 rounded-full font-bold transition-colors print:hidden',
        compacto ? 'size-10 text-mar-forte hover:bg-mar-suave' : 'min-h-10 bg-mar-suave px-4 text-sm text-mar-forte hover:bg-mar-borda/60',
        falando && 'animate-pulsar bg-mar text-white hover:bg-mar-forte',
      )}
    >
      {falando ? <Square aria-hidden size={16} /> : <Volume2 aria-hidden size={18} />}
      {!compacto && <span>{falando ? 'Parar' : rotulo}</span>}
    </button>
  );
}
