import { Home, Hospital, Siren } from 'lucide-react';
import type { ReactNode } from 'react';
import type { SinalSaude } from '../../data/sinaisSaude';
import { ICONE_SINAL } from '../../lib/aparencia';
import { href } from '../../lib/router';
import { cx } from '../../lib/cx';
import { IconeRedondo } from '../atoms/IconeRedondo';
import { BotaoOuvir } from '../molecules/BotaoOuvir';

function Lista({ titulo, icone, tom, itens }: { titulo: string; icone: ReactNode; tom: 'casa' | 'ubs' | 'urgente'; itens: string[] }) {
  if (!itens.length) return null;
  const cores = {
    casa: 'bg-areia-2/70 text-tinta',
    ubs: 'bg-mar-suave text-mar-forte',
    urgente: 'bg-perigo-suave text-perigo-forte',
  }[tom];
  return (
    <div className="flex min-w-0 flex-col gap-2 break-inside-avoid">
      <h4 className={cx('flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-bold [print-color-adjust:exact]', cores)}>
        {icone} {titulo}
      </h4>
      <ul className="flex flex-col gap-1.5 px-1">
        {itens.map((s) => (
          <li key={s} className="flex gap-2 text-tinta-2">
            <span aria-hidden className={cx('mt-2 size-1.5 flex-none rounded-full', tom === 'urgente' ? 'bg-perigo' : tom === 'ubs' ? 'bg-mar' : 'bg-tinta-3')} />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const textoSinal = (s: SinalSaude) =>
  `${s.titulo}. ${s.quando} Procure a UBS se: ${s.ubs.join(' ')} Vá à UPA ou ligue 192 se: ${s.urgente.join(' ')}`;

/** `compacto`: só UBS e urgência, para caber na ficha impressa do agente de saúde. */
export function CartaoSinalSaude({ sinal, compacto = false, nivel = 3 }: { sinal: SinalSaude; compacto?: boolean; nivel?: 2 | 3 }) {
  const Titulo = nivel === 2 ? 'h2' : 'h3';
  const Icone = ICONE_SINAL[sinal.id] ?? Hospital;
  return (
    <li
      id={`sinal-${sinal.id}`}
      className="flex scroll-mt-24 flex-col gap-3 rounded-cartao border border-borda/80 bg-white p-4 shadow-cartao break-inside-avoid sm:p-5 print:border-borda print:p-3 print:shadow-none"
    >
      <div className="flex items-start gap-3">
        <IconeRedondo className="size-10 bg-mar-suave text-mar-forte print:hidden">
          <Icone aria-hidden size={20} />
        </IconeRedondo>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Titulo className="text-lg">{sinal.titulo}</Titulo>
          <p className="text-sm text-tinta-2">{sinal.quando}</p>
        </div>
        {!compacto && <BotaoOuvir rotulo={`Ouvir: ${sinal.titulo}`} texto={() => textoSinal(sinal)} compacto />}
      </div>
      <div className={cx('grid gap-3', compacto ? 'sm:grid-cols-2 print:grid-cols-2' : 'md:grid-cols-3')}>
        {!compacto && <Lista titulo="Em casa" tom="casa" icone={<Home aria-hidden size={16} />} itens={sinal.emCasa} />}
        <Lista titulo="Procure a UBS se…" tom="ubs" icone={<Hospital aria-hidden size={16} />} itens={sinal.ubs} />
        <Lista titulo="Vá à UPA ou ligue 192 se…" tom="urgente" icone={<Siren aria-hidden size={16} />} itens={sinal.urgente} />
      </div>
      {!compacto && sinal.conte && <p className="rounded-md bg-pessego-suave px-3 py-2 text-sm text-tinta">{sinal.conte}</p>}
      {!compacto && sinal.guia && (
        <a href={href(`guias/${sinal.guia}`)} className="inline-flex min-h-8 w-fit items-center text-sm font-bold text-mar-forte underline print:hidden">
          Ver o guia completo
        </a>
      )}
    </li>
  );
}
