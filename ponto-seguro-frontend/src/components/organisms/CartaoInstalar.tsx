import { Download } from 'lucide-react';
import { Botao } from '../atoms/Botao';
import { Cartao } from '../atoms/Cartao';

export function CartaoInstalar({ onInstalar }: { onInstalar: () => void }) {
  return (
    <Cartao className="flex flex-col items-start gap-3">
      <p className="flex gap-2">
        <Download aria-hidden size={18} className="mt-0.5 flex-none text-mar" />
        <span>
          <strong>Instale o app.</strong> Abre pela tela inicial, mesmo sem internet.
        </span>
      </p>
      <Botao tamanho="pequeno" onClick={onInstalar}>Instalar</Botao>
    </Cartao>
  );
}
