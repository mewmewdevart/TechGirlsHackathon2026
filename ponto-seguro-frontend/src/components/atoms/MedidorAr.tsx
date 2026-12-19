export function MedidorAr({ valor, texto }: { valor: number; texto: string }) {
  const max = 200;
  const ang = Math.PI * (1 - Math.min(valor, max) / max);
  const x = 100 + 56 * Math.cos(ang);
  const y = 100 - 56 * Math.sin(ang);
  const faixas = ['var(--color-oliva)', 'var(--color-dourado)', '#d8b377', '#c97e6e', 'var(--color-perigo)', 'var(--color-ameixa)'];
  return (
    <svg className="mx-auto mt-1 block w-full max-w-60" viewBox="0 0 200 150" role="img" aria-label={`Qualidade do ar: ${valor}, ${texto}`}>
      {faixas.map((cor, i) => {
        const a1 = Math.PI * (1 - i / faixas.length);
        const a2 = Math.PI * (1 - (i + 1) / faixas.length);
        const r = 80;
        const p = (a: number) => `${100 + r * Math.cos(a)} ${100 - r * Math.sin(a)}`;
        return <path key={cor} d={`M ${p(a1)} A ${r} ${r} 0 0 1 ${p(a2)}`} stroke={cor} strokeWidth="18" fill="none" />;
      })}
      <line x1="100" y1="100" x2={x} y2={y} stroke="var(--color-tinta)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="7" fill="var(--color-tinta)" />
      <text x="100" y="142" textAnchor="middle" fontSize="28" fontWeight="800" fill="var(--color-tinta)">{valor}</text>
    </svg>
  );
}
