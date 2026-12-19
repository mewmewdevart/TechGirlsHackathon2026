import { useCallback, useState } from 'react';

/**
 * Posição atual pelo GPS do aparelho ("Onde estou?").
 * O GPS funciona sem internet. A posição fica só na memória da tela: não é salva nem enviada a nenhum servidor.
 */

export interface Posicao {
  lat: number;
  lng: number;
  /** Raio de incerteza em metros, como o aparelho informa. */
  precisao: number;
  simulada?: boolean;
}

export type SituacaoPosicao =
  | { estado: 'parado' }
  | { estado: 'buscando' }
  | { estado: 'pronto'; posicao: Posicao }
  | { estado: 'erro'; motivo: 'negado' | 'indisponivel' | 'demorou' | 'sem-suporte' };

/** Ponto público usado só na demonstração (centro de Porto Alegre, RS). */
export const POSICAO_DEMO: Posicao = { lat: -30.0277, lng: -51.2287, precisao: 25, simulada: true };

export function formatarPosicao(p: Pick<Posicao, 'lat' | 'lng'>): string {
  return `${p.lat.toFixed(5)}, ${p.lng.toFixed(5)}`;
}

export function descreverPrecisao(metros: number): string {
  if (metros <= 20) return 'Ponto bem certo: pode errar até 20 metros';
  if (metros < 1000) return `Pode errar até ${Math.round(metros / 10) * 10} metros`;
  return `Ponto pouco certo: pode errar até ${(metros / 1000).toFixed(1).replace('.', ',')} km. Vá para um lugar aberto e tente de novo.`;
}

export function linkMapaPosicao(p: Pick<Posicao, 'lat' | 'lng'>): string {
  return `https://www.google.com/maps/search/?api=1&query=${p.lat.toFixed(5)},${p.lng.toFixed(5)}`;
}

/** Texto para mandar por SMS (funciona sem internet) a alguém da família. */
export function mensagemPosicao(p: Pick<Posicao, 'lat' | 'lng'>): string {
  return `Preciso de ajuda. Estou neste ponto: ${formatarPosicao(p)}. Mapa: ${linkMapaPosicao(p)}`;
}

export function linkSmsPosicao(p: Pick<Posicao, 'lat' | 'lng'>): string {
  return `sms:?&body=${encodeURIComponent(mensagemPosicao(p))}`;
}

/** Os números lidos em voz alta, um a um, para ditar ao atendente. */
export function posicaoEmVoz(p: Pick<Posicao, 'lat' | 'lng'>): string {
  const digitos = (t: string) => t.split('').join(' ');
  const ditar = (n: number) => {
    const [inteiro, decimal] = Math.abs(n).toFixed(5).split('.');
    return `${n < 0 ? 'menos ' : ''}${digitos(inteiro)} vírgula ${digitos(decimal)}`;
  };
  return `Latitude: ${ditar(p.lat)}. Longitude: ${ditar(p.lng)}.`;
}

export const MENSAGEM_ERRO: Record<Extract<SituacaoPosicao, { estado: 'erro' }>['motivo'], string> = {
  negado: 'O celular não deixou o app ver a localização. Libere a localização para este site nas configurações do navegador, ou use as placas da rua.',
  indisponivel: 'O GPS não achou sua posição. Vá para um lugar mais aberto, longe de prédios altos, e tente de novo.',
  demorou: 'O GPS demorou demais. Tente de novo em um lugar mais aberto.',
  'sem-suporte': 'Este aparelho não tem localização. Use as placas da rua e os pontos de referência.',
};

export function usePosicao() {
  const [situacao, setSituacao] = useState<SituacaoPosicao>({ estado: 'parado' });

  const localizar = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setSituacao({ estado: 'erro', motivo: 'sem-suporte' });
      return;
    }
    setSituacao({ estado: 'buscando' });
    navigator.geolocation.getCurrentPosition(
      (p) => setSituacao({ estado: 'pronto', posicao: { lat: p.coords.latitude, lng: p.coords.longitude, precisao: p.coords.accuracy } }),
      (e) => setSituacao({ estado: 'erro', motivo: e.code === e.PERMISSION_DENIED ? 'negado' : e.code === e.TIMEOUT ? 'demorou' : 'indisponivel' }),
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 },
    );
  }, []);

  const simular = useCallback(() => setSituacao({ estado: 'pronto', posicao: POSICAO_DEMO }), []);

  return { situacao, localizar, simular };
}
