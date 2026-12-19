import { Clock, WifiOff } from 'lucide-react';
import { estaVelho, idadeDosDados } from '../../lib/atualizacao';
import { useOnline } from '../../lib/hooks';
import { cx } from '../../lib/cx';

/**
 * Avisa que um dado guardado pode estar desatualizado: quando não há internet,
 * ou quando a última busca falhou e o dado já tem mais de 3 horas.
 */
export function AvisoDesatualizado({ quando, deQue, falhou = false, className }: {
  /** Quando o dado foi buscado. Sem isso, não há dado guardado e o aviso não aparece. */
  quando: string | number | null | undefined;
  /** Ex.: "da previsão", "dos alertas oficiais". */
  deQue: string;
  falhou?: boolean;
  className?: string;
}) {
  const online = useOnline();
  if (!quando) return null;
  const velho = estaVelho(quando);
  if (online && !(falhou && velho)) return null;

  const Icone = online ? Clock : WifiOff;
  return (
    <p role="status" className={cx('flex items-start gap-2 rounded-md bg-alerta-suave px-3 py-2 text-sm text-alerta', className)}>
      <Icone aria-hidden size={16} className="mt-0.5 flex-none" />
      <span>
        <strong>{online ? 'Não deu para atualizar.' : 'Sem internet.'}</strong> Última atualização {deQue}: {idadeDosDados(quando)}.{' '}
        {velho ? 'Essa informação pode estar velha. Confira de novo quando tiver internet.' : 'Pode ter mudado desde então.'}
      </span>
    </p>
  );
}
