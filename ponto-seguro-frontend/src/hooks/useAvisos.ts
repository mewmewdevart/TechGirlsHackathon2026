import { avisosDoTempo, semRepetirOficiais, useClima } from '../lib/clima';
import { contarNaoLidos, useAvisosLidos } from '../lib/avisosLidos';
import type { Perfil } from '../lib/types';
import { useAlertasDaCasa } from './useAlertasDaCasa';

/** Tudo o que aparece no sino: alertas oficiais do INMET e avisos calculados pela previsão. */
export function useAvisos(perfil: Perfil) {
  const clima = useClima(perfil);
  const oficiais = useAlertasDaCasa(perfil);
  const avisos = clima.clima ? semRepetirOficiais(avisosDoTempo(clima.clima), oficiais.alertas) : [];
  const ids = [...oficiais.alertas.map((a) => `inmet-${a.id}`), ...avisos.map((a) => `tempo-${a.id}-${a.data}`)];
  const lidos = useAvisosLidos();
  return { clima, oficiais, avisos, ids, naoLidos: contarNaoLidos(ids, lidos) };
}
