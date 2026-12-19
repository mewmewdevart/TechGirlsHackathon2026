import { coordenadasConhecidas } from '../lib/clima';
import { useAlertasOficiais } from '../lib/inmet';
import type { Perfil } from '../lib/types';

export function useAlertasDaCasa(perfil: Perfil | null) {
  return useAlertasOficiais(perfil ? { ibge: perfil.endereco.ibge, coords: coordenadasConhecidas(perfil) } : null);
}
