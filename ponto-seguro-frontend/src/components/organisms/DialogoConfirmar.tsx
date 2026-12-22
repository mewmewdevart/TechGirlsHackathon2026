import type { RefObject } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { Botao } from '../atoms/Botao';
import { Dialogo } from '../atoms/Dialogo';

export function DialogoConfirmar({ dialogo, id = 'confirmar', titulo, texto, confirmar, perigo = true, onConfirmar }: {
  dialogo: RefObject<HTMLDialogElement | null>;
  id?: string;
  titulo: string;
  texto: string;
  confirmar: string;
  perigo?: boolean;
  onConfirmar: () => void;
}) {
  return (
    <Dialogo ref={dialogo} aria-labelledby={`${id}-titulo`} aria-describedby={`${id}-texto`}>
      <h2 id={`${id}-titulo`} className="text-xl">{titulo}</h2>
      <p id={`${id}-texto`} className="mt-2 text-tinta-2">{texto}</p>
      <form method="dialog" className="mt-6 flex flex-wrap justify-end gap-2">
        <Botao type="submit" variante="fantasma" value="cancelar" autoFocus>
          <X aria-hidden size={18} /> Cancelar
        </Botao>
        <Botao type="submit" variante={perigo ? 'perigo' : 'primario'} value="confirmar" onClick={onConfirmar}>
          {perigo ? <Trash2 aria-hidden size={18} /> : <Check aria-hidden size={18} />} {confirmar}
        </Botao>
      </form>
    </Dialogo>
  );
}
