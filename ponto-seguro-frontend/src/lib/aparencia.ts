import { Bug, CloudRain, Droplets, Flame, Mountain, Snowflake, Sun, Wind, type LucideIcon } from 'lucide-react';
import type { GuiaId } from '../data/guias';
import type { RiscoId } from './types';

export const COR_GUIA: Record<GuiaId, string> = {
  enchente: '#e4eff2',
  tempestade: '#e8eaf4',
  vendaval: '#e6f1e6',
  deslizamento: '#ede9e4',
  calor: '#f4f4df',
  frio: '#e5eef2',
  seca: '#f2f3dc',
  fumaca: '#eee9f0',
  dengue: '#e9f2e4',
  'sem-energia': '#f3f3dd',
  afogamento: '#e2edf1',
  'produtos-perigosos': '#eceaf2',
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
