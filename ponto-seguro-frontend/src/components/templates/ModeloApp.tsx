import type { ReactNode } from 'react';
import type { Rota } from '../../lib/router';
import type { Perfil } from '../../lib/types';
import { Cabecalho } from '../organisms/Cabecalho';
import { Toasts } from '../organisms/Toasts';

export function ModeloApp({ rota, local, perfil, children }: { rota: Rota; local?: string; perfil?: Perfil | null; children: ReactNode }) {
  const chave = rota.nome === 'guia' ? `guia-${rota.id}` : rota.nome;
  return (
    <div className="min-h-dvh">
      <a
        href="#conteudo"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded-full bg-noite px-4 py-2 font-bold text-white focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho rota={rota} local={local} perfil={perfil} />
      <main id="conteudo" className="mx-auto max-w-6xl px-4 pt-2 pb-36 sm:px-6 lg:pb-16 print:p-0">
        <div key={chave} className="animate-entrar print:animate-none">{children}</div>
      </main>
      <Toasts />
    </div>
  );
}
