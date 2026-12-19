import type { GuiaId } from '../../data/guias';
import { cx } from '../../lib/cx';

const IMAGENS = import.meta.glob<string>('../../assets/guias/*.webp', { eager: true, query: '?url', import: 'default' });

export function ImagemGuia({ id, className }: { id: GuiaId; className?: string }) {
  return (
    <img
      src={IMAGENS[`../../assets/guias/${id}.webp`]}
      alt=""
      loading="lazy"
      decoding="async"
      className={cx('flex-none rounded-md object-cover', className)}
    />
  );
}
