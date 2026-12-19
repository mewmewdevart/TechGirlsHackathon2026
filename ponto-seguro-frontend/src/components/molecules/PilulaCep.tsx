import { MapPin, Pencil } from 'lucide-react';
import { enderecoCurto, mascaraCep } from '../../lib/local';
import { href } from '../../lib/router';
import type { Endereco } from '../../lib/types';
import { Selo } from '../atoms/Selo';

export function PilulaCep({ endereco, pessoas, exemplo }: { endereco: Endereco; pessoas: number; exemplo: boolean }) {
  const quantas = `${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'}`;
  return (
    <a
      href={href('perfil')}
      aria-label={`Endereço: ${enderecoCurto(endereco)}, ${quantas}. Tocar para mudar.`}
      className="inline-flex max-w-full items-center gap-2 self-start rounded-full border border-borda/80 bg-white px-4 py-2.5 text-sm text-tinta no-underline shadow-cartao transition hover:border-mar-borda hover:shadow-cartao-alto"
    >
      <MapPin aria-hidden size={18} className="flex-none text-mar" />
      <span className="flex min-w-0 flex-wrap items-center gap-x-1.5">
        {endereco.cep && <strong>{mascaraCep(endereco.cep)}</strong>}
        <span className="truncate">{enderecoCurto(endereco)}</span>
        <span className="text-tinta-3">· {quantas}</span>
        {exemplo && <Selo tom="pessego">exemplo fictício</Selo>}
      </span>
      <Pencil aria-hidden size={16} className="flex-none text-tinta-3" />
    </a>
  );
}
