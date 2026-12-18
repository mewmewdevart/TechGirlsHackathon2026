import type { Estado, Municipio, Perfil } from '../lib/types';

export interface Contexto {
  estado: Estado;
  perfil: Perfil;
  municipio: Municipio;
}
