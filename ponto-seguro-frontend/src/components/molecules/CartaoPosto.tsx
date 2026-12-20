import { Phone } from 'lucide-react';
import { km } from '../../lib/format';
import { soDigitos } from '../../lib/local';
import type { PostoComDistancia } from '../../lib/plano';
import { LinkBotao } from '../atoms/Botao';
import { Cartao } from '../atoms/Cartao';
import { Selo } from '../atoms/Selo';

export function CartaoPosto({ posto }: { posto: PostoComDistancia }) {
  const abrigo = posto.tipo === 'Abrigo';
  return (
    <Cartao className="flex flex-col items-start gap-1.5">
      <Selo tom={abrigo ? 'mar' : 'pessego'}>{abrigo ? 'Abrigo' : 'Mais perto, 24h'} · fictício</Selo>
      <strong className="text-lg">{posto.nome}</strong>
      <span className="text-sm text-tinta-2">
        {posto.endereco} · {km(posto.distanciaKm)}
      </span>
      <LinkBotao variante="secundario" tamanho="pequeno" className="mt-1" href={`tel:${soDigitos(posto.telefone)}`}>
        <Phone aria-hidden size={16} /> {posto.telefone}
      </LinkBotao>
    </Cartao>
  );
}
