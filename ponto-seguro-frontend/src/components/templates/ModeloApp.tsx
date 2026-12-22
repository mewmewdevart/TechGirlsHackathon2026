import { Suspense, type ReactNode } from 'react';
import { WifiOff } from 'lucide-react';
import { useOnline } from '../../lib/hooks';
import type { Rota } from '../../lib/router';
import type { Perfil } from '../../lib/types';
import { Cabecalho } from '../organisms/Cabecalho';
import { CabecalhoImpressao, RodapeImpressao } from '../organisms/Impressao';
import { FalhaTela } from '../organisms/FalhaTela';
import { Rodape } from '../organisms/Rodape';
import { Toasts } from '../organisms/Toasts';

export function ModeloApp({
  rota,
  local,
  perfil,
  fundoOnda = false,
  children,
}: {
  rota: Rota;
  local?: string;
  perfil?: Perfil | null;
  fundoOnda?: boolean;
  children: ReactNode;
}) {
  const chave = rota.nome === 'guia' ? `guia-${rota.id}` : rota.nome;
  const online = useOnline();
  const conteudo = (
    <main id="conteudo" className="mx-auto max-w-6xl px-4 pt-4 pb-10 sm:px-6 lg:pb-16 print:p-0">
      <CabecalhoImpressao />
      <div key={chave} className="animate-entrar print:animate-none">
        <FalhaTela>
          <Suspense fallback={<p className="sr-only" role="status">Carregando…</p>}>{children}</Suspense>
        </FalhaTela>
      </div>
      <RodapeImpressao />
    </main>
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded-full bg-noite px-4 py-2 font-bold text-white focus:translate-y-0 print:hidden"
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
      {fundoOnda ? (
        <div className="palco-onda flex-1">
          <svg className="onda-fundo" viewBox="0 0 1440 338" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 112C130 62 248 28 360 112C482 204 590 286 720 286C850 286 942 184 1072 118C1202 52 1320 12 1440 58V338H0V112Z" />
          </svg>
          {conteudo}
        </div>
      ) : (
        <div className="flex-1">{conteudo}</div>
      )}
      <Rodape semMargemTopo={fundoOnda} />
      <Toasts />
    </div>
  );
}
