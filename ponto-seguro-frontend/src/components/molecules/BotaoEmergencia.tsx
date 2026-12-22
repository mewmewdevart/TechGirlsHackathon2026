import { Phone } from 'lucide-react';

export function BotaoEmergencia({ numero, nome, descricao }: { numero: string; nome: string; descricao: string }) {
  return (
    <a
      href={`tel:${numero}`}
      className="flex h-full flex-col gap-1 rounded-cartao bg-perigo p-4 text-white no-underline shadow-cartao transition hover:bg-perigo-forte sm:p-5"
    >
      <span className="text-4xl leading-none font-bold tracking-tight sm:text-5xl">{numero}</span>
      <span className="mt-1 inline-flex min-w-0 items-center gap-1.5 font-bold [overflow-wrap:anywhere]">
        <Phone aria-hidden size={18} /> {nome}
      </span>
      <span className="text-sm text-white/90">{descricao}</span>
    </a>
  );
}
