import { Download } from 'lucide-react';
import { Botao } from '../atoms/Botao';
import { Cartao } from '../atoms/Cartao';
import { ondeFicaOAtalho, type Aparelho } from '../../lib/instalar';

export function CartaoInstalar({ onInstalar, aparelho }: { onInstalar: () => void; aparelho: Aparelho }) {
  return (
    <Cartao className="flex flex-col items-start gap-3">
      <p className="flex gap-2">
        <Download aria-hidden size={18} className="mt-0.5 flex-none text-mar" />
        <span>
          <strong>Instale o app.</strong> {ondeFicaOAtalho(aparelho)}.
        </span>
      </p>
      <Botao tamanho="pequeno" onClick={onInstalar}>
        <Download aria-hidden size={16} /> Instalar
      </Botao>
    </Cartao>
  );
}
