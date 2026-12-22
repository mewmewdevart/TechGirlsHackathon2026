import { Bandage, Biohazard, Brain, Bug, CloudLightning, CloudRain, Droplets, Flame, GlassWater, LifeBuoy, Mountain, Rat, Snowflake, Sun, Thermometer, Waves, Wind, ZapOff, type LucideIcon } from 'lucide-react';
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

export const ICONE_GUIA: Record<GuiaId, LucideIcon> = {
  enchente: Waves,
  tempestade: CloudLightning,
  vendaval: Wind,
  deslizamento: Mountain,
  calor: Sun,
  frio: Snowflake,
  seca: Droplets,
  fumaca: Flame,
  dengue: Bug,
  'sem-energia': ZapOff,
  afogamento: LifeBuoy,
  'produtos-perigosos': Biohazard,
};

/** Ícone de cada situação de saúde da tela Quando procurar a UBS. */
export const ICONE_SINAL: Record<string, LucideIcon> = {
  leptospirose: Rat,
  diarreia: GlassWater,
  calor: Thermometer,
  frio: Snowflake,
  fumaca: Wind,
  dengue: Bug,
  machucados: Bandage,
  mente: Brain,
};
