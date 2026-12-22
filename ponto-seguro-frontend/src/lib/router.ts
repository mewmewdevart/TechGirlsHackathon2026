import { useEffect, useState } from 'react';

export type Rota =
  | { nome: 'inicio' }
  | { nome: 'preparo' }
  | { nome: 'kit' }
  | { nome: 'plano' }
  | { nome: 'guias' }
  | { nome: 'guia'; id: string }
  | { nome: 'emergencia' }
  | { nome: 'fora' }
  | { nome: 'privacidade' }
  | { nome: 'pesquisar' }
  | { nome: 'avisos' }
  | { nome: 'ajustes' }
  | { nome: 'leitura' }
  | { nome: 'perfil' }
  | { nome: 'pronto' }
  | { nome: 'saude' }
  | { nome: 'acs' }
  | { nome: 'receber'; codigo: string };

export function lerRota(hash = window.location.hash): Rota {
  const partes = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [a, b] = partes;
  switch (a) {
    case 'preparo':
    case 'kit':
    case 'plano':
    case 'emergencia':
    case 'fora':
    case 'privacidade':
    case 'pesquisar':
    case 'avisos':
    case 'ajustes':
    case 'leitura':
    case 'perfil':
    case 'pronto':
    case 'saude':
    case 'acs':
      return { nome: a };
    case 'receber':
      return { nome: 'receber', codigo: b ?? '' };
    case 'ubs':
      return { nome: 'saude' };
    case 'guias':
      return b ? { nome: 'guia', id: b } : { nome: 'guias' };
    case 'postos':
      return { nome: 'emergencia' };
    case 'cartao':
      return { nome: 'plano' };
    case 'mais':
    case 'sobre':
      return { nome: 'ajustes' };
    case 'quiz':
      return { nome: 'guias' };
    case 'busca':
      return { nome: 'pesquisar' };
    default:
      return { nome: 'inicio' };
  }
}

export type Aba = 'inicio' | 'guias' | 'emergencia';

export function abaDaRota(rota: Rota): Aba {
  switch (rota.nome) {
    case 'guias':
    case 'guia':
      return 'guias';
    case 'emergencia':
    case 'fora':
    case 'saude':
      return 'emergencia';
    default:
      return 'inicio';
  }
}

export function href(caminho: string) {
  return `#/${caminho}`;
}

export function irPara(caminho: string) {
  window.location.hash = `/${caminho}`;
}

let contador = 0;
function marcarPosicao(primeiraCarga: boolean) {
  const estado = window.history.state as { indice?: number } | null;
  if (typeof estado?.indice === 'number') {
    contador = Math.max(contador, estado.indice);
    return;
  }
  window.history.replaceState({ ...(estado ?? {}), indice: primeiraCarga ? 0 : ++contador }, '');
}

export function podeVoltarNoApp(): boolean {
  const estado = window.history.state as { indice?: number } | null;
  return (estado?.indice ?? 0) > 0;
}

export function useRota(): Rota {
  const [rota, setRota] = useState<Rota>(() => lerRota());
  useEffect(() => {
    marcarPosicao(true);
    const aoMudar = () => {
      marcarPosicao(false);
      setRota(lerRota());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', aoMudar);
    return () => window.removeEventListener('hashchange', aoMudar);
  }, []);
  return rota;
}
