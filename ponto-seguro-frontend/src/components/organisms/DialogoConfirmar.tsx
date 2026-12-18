import type { RefObject } from 'react';
import { Botao } from '../atoms/Botao';
import { Dialogo } from '../atoms/Dialogo';

export function DialogoConfirmar({ dialogo, titulo, texto, confirmar, onConfirmar }: {
  dialogo: RefObject<HTMLDialogElement | null>;
  titulo: string;
  texto: string;
  confirmar: string;
  onConfirmar: () => void;
}) {
  return (
    <Dialogo ref={dialogo} aria-labelledby="confirmar-titulo" aria-describedby="confirmar-texto">
      <h2 id="confirmar-titulo" className="text-xl">{titulo}</h2>
      <p id="confirmar-texto" className="mt-2 text-tinta-2">{texto}</p>
      <form method="dialog" className="mt-6 flex flex-wrap justify-end gap-2">
        <Botao type="submit" variante="fantasma" value="cancelar" autoFocus>Cancelar</Botao>
        <Botao type="submit" variante="perigo" value="confirmar" onClick={onConfirmar}>{confirmar}</Botao>
      </form>
    </Dialogo>
  );
}
