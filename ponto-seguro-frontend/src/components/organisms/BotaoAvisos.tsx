import { Bell } from 'lucide-react';
import { useAvisos } from '../../hooks/useAvisos';
import { href } from '../../lib/router';
import type { Perfil } from '../../lib/types';
import { LinkIcone } from '../atoms/BotaoIcone';

/** Sino do topo. O número mostra só os avisos que a pessoa ainda não viu. */
export function BotaoAvisos({ perfil, atual }: { perfil: Perfil; atual: boolean }) {
  const { naoLidos } = useAvisos(perfil);
  const rotulo = naoLidos ? `Avisos do tempo: ${naoLidos} ${naoLidos === 1 ? 'novo' : 'novos'}` : 'Avisos do tempo';
  return (
    <LinkIcone tom="topo" rotulo={rotulo} href={href('avisos')} aria-current={atual ? 'page' : undefined}>
      <Bell aria-hidden size={20} />
      {naoLidos > 0 && (
        <span aria-hidden className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-perigo text-[11px] font-bold text-white ring-2 ring-areia">
          {naoLidos}
        </span>
      )}
    </LinkIcone>
  );
}
