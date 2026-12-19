import { WifiOff } from 'lucide-react';
import { useOnline } from '../../lib/hooks';

/** Os links de mapa abrem o Google Maps, que precisa de internet. Sem rede, diz o que fazer no lugar. */
export function AvisoMapaOffline() {
  const online = useOnline();
  if (online) return null;
  return (
    <p role="status" className="flex items-start gap-2 rounded-md bg-alerta-suave px-3 py-2 text-sm text-alerta">
      <WifiOff aria-hidden size={18} className="mt-0.5 flex-none" />
      <span>
        <strong>Sem internet, o mapa não abre.</strong> Em perigo, ligue{' '}
        <a href="tel:192" className="font-bold underline">192</a> ou <a href="tel:193" className="font-bold underline">193</a>. Para saber de
        abrigos, ligue <a href="tel:199" className="font-bold underline">199</a>.
      </span>
    </p>
  );
}
