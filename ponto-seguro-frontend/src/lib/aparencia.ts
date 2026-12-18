import { Bug, CloudRain, Droplets, Flame, Mountain, Snowflake, Sun, Wind, type LucideIcon } from 'lucide-react';
import type { GuiaId } from '../data/guias';
import type { RiscoId } from './types';

export const COR_GUIA: Record<GuiaId, string> = {
  enchente: '#dcebfb',
  tempestade: '#e3e4f3',
  vendaval: '#dff1ec',
  deslizamento: '#f6e6d6',
  calor: '#ffe4cc',
  frio: '#e2f2fb',
  seca: '#f8edcf',
  fumaca: '#fde0d6',
  dengue: '#ece3f6',
  'sem-energia': '#fff1c2',
  afogamento: '#d6eff2',
  'produtos-perigosos': '#efe6d8',
};
export const ICONE_RISCO: Record<RiscoId, LucideIcon> = {
  chuva: CloudRain,
  deslizamento: Mountain,
  vendaval: Wind,
  calor: Sun,
  frio: Snowflake,
  seca: Droplets,
  fumaca: Flame,
  dengue: Bug,
};

export const GUIA_DO_RISCO: Record<RiscoId, GuiaId> = {
  chuva: 'enchente',
  deslizamento: 'deslizamento',
  vendaval: 'vendaval',
  calor: 'calor',
  frio: 'frio',
  seca: 'seca',
  fumaca: 'fumaca',
  dengue: 'dengue',
};
