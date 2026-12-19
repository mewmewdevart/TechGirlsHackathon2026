import type { ReactNode } from 'react';
import { WifiOff } from 'lucide-react';
import { useOnline } from '../../lib/hooks';
import type { Rota } from '../../lib/router';
import type { Perfil } from '../../lib/types';
import { Cabecalho } from '../organisms/Cabecalho';
import { Rodape } from '../organisms/Rodape';
import { Toasts } from '../organisms/Toasts';

export function ModeloApp({ rota, local, perfil, children }: { rota: Rota; local?: string; perfil?: Perfil | null; children: ReactNode }) {
  const chave = rota.nome === 'guia' ? `guia-${rota.id}` : rota.nome;
  const online = useOnline();
  return (
    <div className="min-h-dvh">
      <a
        href="#conteudo"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded-full bg-noite px-4 py-2 font-bold text-white focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho rota={rota} local={local} perfil={perfil} />
      {!online && (
        <div role="status" className="border-b border-alerta/20 bg-alerta-suave print:hidden">
          <p className="mx-auto flex max-w-6xl items-start gap-2 px-4 py-2.5 text-sm text-alerta sm:px-6">
            <WifiOff aria-hidden size={18} className="mt-0.5 flex-none" />
            <span>
              <strong>Você está sem internet.</strong> O tempo e os alertas são da última vez que o app conectou e podem ter mudado. Os guias, a
              mochila, o plano e os números de emergência funcionam normalmente.
            </span>
          </p>
        </div>
      )}
      <main id="conteudo" className="mx-auto max-w-6xl px-4 pt-4 pb-10 sm:px-6 lg:pb-16 print:p-0">
        <div key={chave} className="animate-entrar print:animate-none">{children}</div>
      </main>
      <Rodape />
      <Toasts />
    </div>
  );
}
