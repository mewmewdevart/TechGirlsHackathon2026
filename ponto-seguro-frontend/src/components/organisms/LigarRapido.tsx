import { Phone } from 'lucide-react';
import { NUMEROS_EMERGENCIA, NUMEROS_INFORMACAO } from '../../data/guias';
import { LinkBotao } from '../atoms/Botao';

const NOME_NUMERO: Record<string, string> = Object.fromEntries([...NUMEROS_EMERGENCIA, ...NUMEROS_INFORMACAO].map((n) => [n.numero, n.nome]));

export function LigarRapido({ numeros }: { numeros: string[] }) {
  return (
    <section aria-labelledby="ligar-rapido">
      <h2 id="ligar-rapido" className="sr-only">Em perigo, ligue</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(92px,1fr))] gap-2">
        {numeros.map((n) => (
          <LinkBotao key={n} variante={n === '136' ? 'secundario' : 'perigo'} href={`tel:${n}`} className="min-h-14 flex-col gap-0 rounded-cartao px-2 py-2 leading-tight sm:flex-row sm:gap-2">
            <span className="inline-flex items-center gap-1.5 text-lg">
              <Phone aria-hidden size={18} /> {n}
            </span>
            {NOME_NUMERO[n] && <span className="text-xs font-normal opacity-90 sm:text-sm">{NOME_NUMERO[n]}</span>}
          </LinkBotao>
        ))}
      </div>
    </section>
  );
}
