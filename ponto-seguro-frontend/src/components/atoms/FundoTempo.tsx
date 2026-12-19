import type { Cena } from '../../lib/clima';

const IMAGENS = import.meta.glob<string>('../../assets/tempo/*.webp', { eager: true, query: '?url', import: 'default' });

export function FundoTempo({ cena }: { cena: Cena }) {
  const src = IMAGENS[`../../assets/tempo/${cena.clima}-${cena.periodo}.webp`];
  return (
    <img
      src={src}
      alt=""
      data-cena={`${cena.clima}-${cena.periodo}`}
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover object-[center_68%]"
    />
  );
}
