import { Bug, CloudRain, Droplets, Flame, Mountain, Snowflake, Sun, Wind, type LucideIcon } from 'lucide-react';
import type { GuiaId } from '../data/guias';
import type { RiscoId } from './types';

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
