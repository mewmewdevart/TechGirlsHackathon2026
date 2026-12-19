import { useRef } from 'react';
import { BookOpen, Home, Phone, Search, Settings, WifiOff, type LucideIcon } from 'lucide-react';
import { cx } from '../../lib/cx';
import { useOnline } from '../../lib/hooks';
import { abaDaRota, href, type Aba, type Rota } from '../../lib/router';
import type { Perfil } from '../../lib/types';
import { BotaoIcone, LinkIcone } from '../atoms/BotaoIcone';
import { Marca } from '../atoms/Marca';
import { BotaoAvisos } from './PainelAvisos';
import { PainelBusca } from './PainelBusca';

const NAV: { rota: Aba; rotulo: string; icone: LucideIcon }[] = [
  { rota: 'inicio', rotulo: 'Minha casa', icone: Home },
  { rota: 'guias', rotulo: 'O que fazer', icone: BookOpen },
  { rota: 'emergencia', rotulo: 'Emergência', icone: Phone },
];

function Navegacao({ atual }: { atual: Aba }) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-[10px] bg-white/95 p-1.5 shadow-flutuante backdrop-blur-xs lg:static lg:inset-auto lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none print:hidden"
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
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-[6px] px-2 text-xs font-bold no-underline transition [@media(max-height:480px)]:min-h-10 [@media(max-height:480px)]:flex-row [@media(max-height:480px)]:gap-2 lg:min-h-11 lg:flex-row lg:gap-2 lg:rounded-[6px] lg:px-5 lg:text-sm',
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
  const busca = useRef<HTMLDialogElement>(null);

  return (
    <header className="sticky top-0 z-30 [@media(max-height:480px)]:static border-b border-borda/70 before:absolute before:inset-0 before:-z-10 before:bg-areia/95 before:backdrop-blur-xs print:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 ">
        <div className="min-w-0 flex-1 lg:flex-none">
          <Marca local={local} />
        </div>
        <div className="lg:flex lg:flex-1 lg:justify-center">
          <Navegacao atual={abaDaRota(rota)} />
        </div>
        <div className="flex flex-none items-center gap-2">
          {!online && (
            <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-alerta-suave px-3 py-1.5 text-xs font-bold text-alerta">
              <WifiOff aria-hidden size={16} /> <span className="hidden sm:inline">Sem internet</span>
            </span>
          )}
          <BotaoIcone
            tom="topo"
            rotulo="Pesquisar"
            onClick={() => {
              busca.current?.showModal();
              document.getElementById('busca-campo')?.focus();
            }}
          >
            <Search aria-hidden size={20} />
          </BotaoIcone>
          {perfil && <BotaoAvisos perfil={perfil} />}
          {perfil && (
            <LinkIcone tom="topo" rotulo="Ajustes" href={href('ajustes')} aria-current={rota.nome === 'ajustes' ? 'page' : undefined}>
              <Settings aria-hidden size={20} />
            </LinkIcone>
          )}
        </div>
      </div>
      <PainelBusca dialogo={busca} />
    </header>
  );
}
