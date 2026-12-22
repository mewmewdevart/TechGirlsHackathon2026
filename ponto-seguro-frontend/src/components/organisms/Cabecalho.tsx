import { ALargeSmall, BookOpen, Home, Phone, Search, Settings, WifiOff, type LucideIcon } from 'lucide-react';
import { cx } from '../../lib/cx';
import { useOnline } from '../../lib/hooks';
import { abaDaRota, href, type Aba, type Rota } from '../../lib/router';
import type { Perfil } from '../../lib/types';
import { LinkIcone } from '../atoms/BotaoIcone';
import { Marca } from '../atoms/Marca';
import { Selo } from '../atoms/Selo';
import { BotaoAvisos } from './BotaoAvisos';

const NAV: { rota: Aba; rotulo: string; icone: LucideIcon }[] = [
  { rota: 'inicio', rotulo: 'Meu plano', icone: Home },
  { rota: 'guias', rotulo: 'O que fazer', icone: BookOpen },
  { rota: 'emergencia', rotulo: 'Emergência', icone: Phone },
];

function Navegacao({ atual }: { atual: Aba }) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-[10px] border border-borda/80 bg-white/95 p-1.5 shadow-flutuante backdrop-blur-xs lg:static lg:inset-auto lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none print:hidden"
    >
      <ul className="grid grid-cols-3 gap-1">
        {NAV.map(({ rota, rotulo, icone: Icone }) => {
          const ativo = rota === atual;
          const sos = rota === 'emergencia';
          return (
            <li key={rota}>
              <a
                href={href(rota)}
                aria-current={ativo ? 'page' : undefined}
                className={cx(
                  'flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 rounded-[6px] px-1 text-center text-[min(0.75rem,4vw)] leading-tight font-bold no-underline transition [@media(max-height:480px)]:min-h-10 [@media(max-height:480px)]:flex-row [@media(max-height:480px)]:gap-2 lg:min-h-11 lg:flex-row lg:gap-2 lg:rounded-[6px] lg:px-5 lg:text-sm',
                  ativo && sos && 'bg-perigo text-white',
                  ativo && !sos && 'bg-mar text-white',
                  !ativo && sos && 'text-perigo hover:bg-perigo-suave',
                  !ativo && !sos && 'text-tinta-2 hover:bg-areia-2',
                )}
              >
                <Icone aria-hidden size={22} />
                <span>{rotulo}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Cabecalho({ rota, local, perfil }: { rota: Rota; local?: string; perfil?: Perfil | null }) {
  const online = useOnline();

  return (
    <header className="sticky top-0 z-30 [@media(max-height:480px)]:static border-b border-borda/70 before:absolute before:inset-0 before:-z-10 before:bg-areia/95 before:backdrop-blur-xs print:hidden">
      {/* O topo é um container: como as medidas são em rem, com a letra maior o nome some antes, e nada fica por cima dos botões. */}
      <div className="@container/topo mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <div className={cx('min-w-0 flex-1 lg:flex-none', perfil && '@max-[16.25rem]/topo:hidden')}>
          <Marca local={local} textoClasse={perfil ? '@max-[24.5rem]/topo:hidden' : '@max-[18rem]/topo:hidden'} />
        </div>
        <div className="lg:flex lg:flex-1 lg:justify-center">
          <Navegacao atual={abaDaRota(rota)} />
        </div>
        <div className="ml-auto flex flex-none items-center gap-2 @max-[15rem]/topo:gap-1 @max-[15rem]/topo:[&>a]:size-9">
          {!online && (
            <span role="status">
              <Selo tom="semana" className="py-1">
                <WifiOff aria-hidden size={14} /> <span className="hidden sm:inline">Sem internet</span>
              </Selo>
            </span>
          )}
          <LinkIcone tom="topo" rotulo="Ajustes de leitura" href={href('leitura')} aria-current={rota.nome === 'leitura' ? 'page' : undefined}>
            <ALargeSmall aria-hidden size={22} />
          </LinkIcone>
          <LinkIcone tom="topo" rotulo="Pesquisar" href={href('pesquisar')} aria-current={rota.nome === 'pesquisar' ? 'page' : undefined}>
            <Search aria-hidden size={20} />
          </LinkIcone>
          {perfil && <BotaoAvisos perfil={perfil} atual={rota.nome === 'avisos'} />}
          {perfil && (
            <LinkIcone tom="topo" rotulo="Ajustes" href={href('ajustes')} aria-current={rota.nome === 'ajustes' ? 'page' : undefined}>
              <Settings aria-hidden size={20} />
            </LinkIcone>
          )}
        </div>
      </div>
    </header>
  );
}
