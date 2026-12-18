import { cx } from '../../lib/cx';

type Nivel = 'alto' | 'moderado' | 'baixo';

const PALAVRA: Record<Nivel, string> = { alto: 'Alto', moderado: 'Médio', baixo: 'Baixo' };
const COR: Record<Nivel, string> = { alto: 'text-perigo', moderado: 'text-alerta', baixo: 'text-tinta-3' };
const BARRAS: Record<Nivel, number> = { alto: 3, moderado: 2, baixo: 1 };

export function NivelRisco({ nivel }: { nivel: Nivel }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 text-xs font-bold', COR[nivel])}>
      <span className="flex items-end gap-0.5" aria-hidden>
        {[1, 2, 3].map((i) => (
          <i key={i} className={cx('block w-1 rounded-sm', i === 1 ? 'h-1.5' : i === 2 ? 'h-2.5' : 'h-3.5', i <= BARRAS[nivel] ? 'bg-current' : 'bg-areia-3')} />
        ))}
      </span>
      <span className="sr-only">Risco </span>
      {PALAVRA[nivel]}
    </span>
  );
}
