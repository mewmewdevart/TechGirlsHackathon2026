import { useEffect, useEffectEvent, useSyncExternalStore } from 'react';
import type { GuiaId } from '../data/guias';
import { semAcento } from './format';
import { UFS, ehExemplo, localDoPerfil, soDigitos } from './local';
import { bairroDoPerfil } from './plano';
import { semFalhar } from './seguro';
import { aoApagarTudo, atualizar } from './store';
import type { Perfil } from './types';


export interface Coordenadas {
  lat: number;
  lng: number;
}

export interface Dia {
  data: string;
  codigo: number;
  max: number;
  min: number;
  chuvaMm: number;
  chuvaProb: number;
  rajada: number;
  uv: number;
  umidadeMin: number;
}

export interface Clima {
  buscadoEm: string;
  chave: string;
  agora: {
    hora: string;
    temp: number;
    sensacao: number;
    umidade: number;
    chuvaMm: number;
    vento: number;
    codigo: number;
    dia: boolean;
  };
  dias: Dia[];
  ar: { aqi: number; pm25: number } | null;
}


export type Tema = 'sol' | 'noite' | 'nublado' | 'chuva' | 'tempestade' | 'frio';

export function descreverTempo(codigo: number): { texto: string; tema: Tema } {
  if (codigo === 0) return { texto: 'Céu limpo', tema: 'sol' };
  if (codigo === 1) return { texto: 'Quase sem nuvens', tema: 'sol' };
  if (codigo === 2) return { texto: 'Sol entre nuvens', tema: 'nublado' };
  if (codigo === 3) return { texto: 'Nublado', tema: 'nublado' };
  if (codigo === 45 || codigo === 48) return { texto: 'Neblina', tema: 'nublado' };
  if (codigo >= 51 && codigo <= 57) return { texto: 'Garoa', tema: 'chuva' };
  if (codigo >= 61 && codigo <= 67) return { texto: codigo >= 65 ? 'Chuva forte' : 'Chuva', tema: 'chuva' };
  if (codigo >= 71 && codigo <= 77) return { texto: 'Neve', tema: 'frio' };
  if (codigo >= 80 && codigo <= 82) return { texto: codigo === 82 ? 'Pancadas fortes' : 'Pancadas de chuva', tema: 'chuva' };
  if (codigo === 85 || codigo === 86) return { texto: 'Neve', tema: 'frio' };
  if (codigo >= 95) return { texto: codigo >= 96 ? 'Temporal com granizo' : 'Temporal com raios', tema: 'tempestade' };
  return { texto: 'Tempo variável', tema: 'nublado' };
}

export type ClimaCena = 'limpo' | 'nublado' | 'chuva' | 'tempestade' | 'calor' | 'frio';
export type Periodo = 'manha' | 'tarde' | 'noite';
export type Cena = { clima: ClimaCena; periodo: Periodo };

export function periodoDoDia(hora: string, dia: boolean): Periodo {
  if (!dia) return 'noite';
  return Number(hora.slice(11, 13)) < 12 ? 'manha' : 'tarde';
}

export function cenaAgora(c: Clima): Cena {
  const { tema } = descreverTempo(c.agora.codigo);
  const periodo = periodoDoDia(c.agora.hora, c.agora.dia);
  const seco = tema === 'sol' || tema === 'nublado';
  if (tema === 'frio' || (seco && c.agora.temp <= 12)) return { clima: 'frio', periodo };
  if (seco && (c.agora.temp >= 32 || c.agora.sensacao >= 34)) return { clima: 'calor', periodo };
  if (tema === 'sol' || tema === 'noite') return { clima: 'limpo', periodo };
  return { clima: tema, periodo };
}

export function qualidadeDoAr(aqi: number): { texto: string; nivel: 'bom' | 'medio' | 'ruim' | 'perigo' } {
  if (aqi <= 50) return { texto: 'Boa', nivel: 'bom' };
  if (aqi <= 100) return { texto: 'Mais ou menos', nivel: 'medio' };
  if (aqi <= 150) return { texto: 'Ruim para quem tem asma, idosos e crianças', nivel: 'ruim' };
  if (aqi <= 200) return { texto: 'Ruim', nivel: 'ruim' };
  return { texto: 'Muito ruim', nivel: 'perigo' };
}


export interface AvisoTempo {
  id: string;
  nivel: 'atencao' | 'perigo';
  titulo: string;
  texto: string;
  data: string;
  guia: GuiaId;
}

/**
 * Tira os avisos calculados pelo app que repetem um alerta oficial do mesmo tipo no mesmo dia.
 * O oficial vale mais: assim o app nunca mostra "Perigo" por conta própria quando o INMET diz "Atenção".
 * Datas do INMET vêm como "2026-12-20 00:00:00"; as do app, como "2026-12-20".
 */
export function semRepetirOficiais(avisos: AvisoTempo[], oficiais: { guia: GuiaId | null; inicio: string; fim: string }[]): AvisoTempo[] {
  return avisos.filter(
    (a) => !oficiais.some((o) => o.guia === a.guia && o.inicio.trim().slice(0, 10) <= a.data && a.data <= o.fim.trim().slice(0, 10)),
  );
}

const DIA_CURTO = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

export function nomeDoDia(data: string, hoje: string): string {
  if (data === hoje) return 'hoje';
  const d = new Date(`${data}T12:00:00`);
  const h = new Date(`${hoje}T12:00:00`);
  const diff = Math.round((d.getTime() - h.getTime()) / 86_400_000);
  if (diff === 1) return 'amanhã';
  return DIA_CURTO[d.getDay()];
}

export function avisosDoTempo(c: Clima): AvisoTempo[] {
  const hoje = c.agora.hora.slice(0, 10);
  const avisos: AvisoTempo[] = [];
  const primeiro = (teste: (d: Dia) => boolean) => c.dias.find(teste);
  const quando = (d: Dia) => nomeDoDia(d.data, hoje);

  const temporal = primeiro((d) => d.codigo >= 95);
  if (temporal) {
    avisos.push({ id: 'temporal', nivel: 'perigo', titulo: `Temporal ${quando(temporal)}`, texto: 'Raios e vento forte. Fique longe de árvores e postes.', data: temporal.data, guia: 'tempestade' });
  }
  const chuva = primeiro((d) => d.chuvaMm >= 30);
  if (chuva) {
    avisos.push({
      id: 'chuva',
      nivel: chuva.chuvaMm >= 50 ? 'perigo' : 'atencao',
      titulo: `Chuva forte ${quando(chuva)}`,
      texto: `Previsão de ${Math.round(chuva.chuvaMm)} mm, muita água em pouco tempo. Pode alagar ruas e encher córregos. Não atravesse água.`,
      data: chuva.data,
      guia: 'enchente',
    });
  }
  const vento = primeiro((d) => d.rajada >= 60);
  if (vento && !temporal) {
    avisos.push({
      id: 'vento',
      nivel: vento.rajada >= 80 ? 'perigo' : 'atencao',
      titulo: `Vento forte ${quando(vento)}: rajadas de ${Math.round(vento.rajada)} km/h`,
      texto: 'Recolha objetos soltos do quintal e da laje.',
      data: vento.data,
      guia: 'tempestade',
    });
  }
  const calor = primeiro((d) => d.max >= 34);
  if (calor) {
    avisos.push({
      id: 'calor',
      nivel: calor.max >= 38 ? 'perigo' : 'atencao',
      titulo: `Calor extremo ${quando(calor)}: ${Math.round(calor.max)}°C`,
      texto: 'Beba água sem esperar ter sede. Cuide de idosos e bebês.',
      data: calor.data,
      guia: 'calor',
    });
  }
  const frio = primeiro((d) => d.min <= 5);
  if (frio) {
    avisos.push({
      id: 'frio',
      nivel: frio.min <= 0 ? 'perigo' : 'atencao',
      titulo: `Frio intenso ${quando(frio)}: ${Math.round(frio.min)}°C`,
      texto: 'Agasalhe idosos e bebês. Nunca use braseiro em quarto fechado.',
      data: frio.data,
      guia: 'frio',
    });
  }
  const seco = primeiro((d) => d.umidadeMin > 0 && d.umidadeMin <= 30);
  if (seco) {
    avisos.push({ id: 'seco', nivel: seco.umidadeMin <= 20 ? 'perigo' : 'atencao', titulo: `Ar muito seco ${quando(seco)}`, texto: `Só ${Math.round(seco.umidadeMin)}% de umidade. Beba água e evite exercício no meio do dia.`, data: seco.data, guia: 'seca' });
  }
  const uv = primeiro((d) => d.uv >= 11);
  if (uv && !calor) {
    avisos.push({ id: 'uv', nivel: 'atencao', titulo: `Sol muito forte ${quando(uv)}`, texto: 'O sol pode queimar a pele em poucos minutos. Evite o sol das 10h às 16h.', data: uv.data, guia: 'calor' });
  }
  if (c.ar && c.ar.aqi > 100) {
    avisos.push({ id: 'ar', nivel: c.ar.aqi > 150 ? 'perigo' : 'atencao', titulo: `Ar ${qualidadeDoAr(c.ar.aqi).texto.toLowerCase()}`, texto: 'Feche janelas. Quem tem asma deve evitar sair.', data: hoje, guia: 'fumaca' });
  }
  return avisos.sort((a, b) => (a.nivel === b.nivel ? a.data.localeCompare(b.data) : a.nivel === 'perigo' ? -1 : 1));
}


interface RespostaPrevisao {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    precipitation_probability_max: (number | null)[];
    wind_gusts_10m_max: number[];
    uv_index_max: (number | null)[];
    relative_humidity_2m_min: (number | null)[];
  };
}

export function converterPrevisao(j: RespostaPrevisao, chave: string, ar: Clima['ar'], agora = new Date()): Clima {
  const d = j.daily;
  return {
    buscadoEm: agora.toISOString(),
    chave,
    agora: {
      hora: j.current.time,
      temp: j.current.temperature_2m,
      sensacao: j.current.apparent_temperature,
      umidade: j.current.relative_humidity_2m,
      chuvaMm: j.current.precipitation,
      vento: j.current.wind_speed_10m,
      codigo: j.current.weather_code,
      dia: j.current.is_day === 1,
    },
    dias: d.time.map((data, i) => ({
      data,
      codigo: d.weather_code[i],
      max: d.temperature_2m_max[i],
      min: d.temperature_2m_min[i],
      chuvaMm: d.precipitation_sum[i] ?? 0,
      chuvaProb: d.precipitation_probability_max[i] ?? 0,
      rajada: d.wind_gusts_10m_max[i] ?? 0,
      uv: d.uv_index_max[i] ?? 0,
      umidadeMin: d.relative_humidity_2m_min[i] ?? 0,
    })),
    ar,
  };
}

const normalizarNome = (t: string) => semAcento(t).trim();

/** Arredonda para 2 casas (cerca de 1 km): o tempo continua certo e a posição da casa não sai do aparelho. */
export function aproximar(c: Coordenadas): Coordenadas {
  return { lat: Math.round(c.lat * 100) / 100, lng: Math.round(c.lng * 100) / 100 };
}

export async function buscarCoordenadasPorCep(cep: string, fetcher: typeof fetch = fetch): Promise<Coordenadas | null> {
  const d = soDigitos(cep);
  if (d.length !== 8) return null;
  try {
    const resp = await fetcher(`https://brasilapi.com.br/api/cep/v2/${d}`);
    if (!resp.ok) return null;
    const j = (await resp.json()) as { location?: { coordinates?: { latitude?: string | number; longitude?: string | number } } };
    const lat = Number(j.location?.coordinates?.latitude);
    const lng = Number(j.location?.coordinates?.longitude);
    return Number.isFinite(lat) && Number.isFinite(lng) ? aproximar({ lat, lng }) : null;
  } catch {
    return null;
  }
}

export async function buscarCoordenadas(cidade: string, uf: string, fetcher: typeof fetch = fetch): Promise<Coordenadas | null> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=10&language=pt&countryCode=BR`;
  const resp = await fetcher(url);
  if (!resp.ok) throw new Error('geocodificacao');
  const j = (await resp.json()) as { results?: { name: string; latitude: number; longitude: number; admin1?: string }[] };
  const estado = UFS.find((u) => u.uf === uf.toUpperCase())?.nome;
  const lista = j.results ?? [];
  const certo =
    lista.find((r) => normalizarNome(r.name) === normalizarNome(cidade) && estado && normalizarNome(r.admin1 ?? '') === normalizarNome(estado)) ??
    lista.find((r) => estado && normalizarNome(r.admin1 ?? '') === normalizarNome(estado)) ??
    lista[0];
  return certo ? { lat: certo.latitude, lng: certo.longitude } : null;
}

export async function buscarClima(c: Coordenadas, fetcher: typeof fetch = fetch): Promise<Clima> {
  const chave = chaveDe(c);
  const p = aproximar(c);
  const previsao =
    `https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lng}` +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max,uv_index_max,relative_humidity_2m_min' +
    '&timezone=auto&forecast_days=8';
  const qualidade = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${p.lat}&longitude=${p.lng}&current=us_aqi,pm2_5`;
  const [rp, ra] = await Promise.allSettled([fetcher(previsao), fetcher(qualidade)]);
  if (rp.status !== 'fulfilled' || !rp.value.ok) throw new Error('previsao');
  let ar: Clima['ar'] = null;
  if (ra.status === 'fulfilled' && ra.value.ok) {
    const j = (await ra.value.json()) as { current?: { us_aqi?: number; pm2_5?: number } };
    if (typeof j.current?.us_aqi === 'number') ar = { aqi: j.current.us_aqi, pm25: j.current.pm2_5 ?? 0 };
  }
  return converterPrevisao((await rp.value.json()) as RespostaPrevisao, chave, ar);
}

export const chaveDe = (c: Coordenadas) => `${c.lat.toFixed(2)},${c.lng.toFixed(2)}`;

export function coordenadasConhecidas(perfil: Perfil): Coordenadas | null {
  if (perfil.coords) return perfil.coords;
  const m = localDoPerfil(perfil);
  const b = bairroDoPerfil(perfil, m) ?? m.bairros[0];
  return b ? { lat: b.lat, lng: b.lng } : null;
}


const CHAVE_CACHE = 'meu-ponto-seguro:clima';
const VALIDADE_MS = 30 * 60 * 1000;

export type SituacaoClima =
  | { estado: 'carregando'; clima: Clima | null }
  | { estado: 'pronto'; clima: Clima }
  | { estado: 'offline'; clima: Clima | null }
  | { estado: 'erro'; clima: Clima | null };

function lerCache(): Clima | null {
  try {
    const t = localStorage.getItem(CHAVE_CACHE);
    return t ? (JSON.parse(t) as Clima) : null;
  } catch {
    return null;
  }
}

let situacao: SituacaoClima = { estado: 'carregando', clima: typeof localStorage === 'undefined' ? null : lerCache() };
let buscandoPara = '';
const ouvintes = new Set<() => void>();
const definir = (s: SituacaoClima) => {
  situacao = s;
  ouvintes.forEach((o) => o());
};

aoApagarTudo(() => {
  buscandoPara = '';
  definir({ estado: 'carregando', clima: null });
});

async function carregar(perfil: Perfil, forcar = false) {
  try {
    let coords = coordenadasConhecidas(perfil);
    const precisaCep = Boolean(perfil.endereco.cep && !perfil.coordsPorCep && !ehExemplo(perfil));
    const alvo = coords && !precisaCep ? chaveDe(coords) : `${perfil.endereco.cep}|${perfil.endereco.cidade}|${perfil.endereco.uf}`;
    const cache = situacao.clima;
    const mesmoLugar = cache && coords && !precisaCep && cache.chave === chaveDe(coords);
    if (!forcar && mesmoLugar && Date.now() - new Date(cache.buscadoEm).getTime() < VALIDADE_MS) {
      definir({ estado: 'pronto', clima: cache });
      return;
    }
    if (buscandoPara === alvo && !forcar) return;
    buscandoPara = alvo;
    definir({ estado: 'carregando', clima: mesmoLugar ? cache : null });
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new TypeError('offline');
    if (!coords || precisaCep) {
      const doCep = perfil.endereco.cep && !ehExemplo(perfil) ? await buscarCoordenadasPorCep(perfil.endereco.cep) : null;
      if (doCep) coords = doCep;
      else if (!coords) coords = await buscarCoordenadas(perfil.endereco.cidade, perfil.endereco.uf);
      if (!coords) throw new Error('cidade');
      const achadas = coords;
      const marcouCep = Boolean(perfil.endereco.cep && !ehExemplo(perfil));
      atualizar((e) => (e.perfil ? { ...e, perfil: { ...e.perfil, coords: achadas, ...(marcouCep ? { coordsPorCep: true } : {}) } } : e));
    }
    const clima = await buscarClima(coords);
    semFalhar(() => localStorage.setItem(CHAVE_CACHE, JSON.stringify(clima)));
    definir({ estado: 'pronto', clima });
  } catch (e) {
    const coords = coordenadasConhecidas(perfil);
    const guardado = coords && situacao.clima?.chave === chaveDe(coords) ? situacao.clima : null;
    definir({ estado: e instanceof TypeError ? 'offline' : 'erro', clima: guardado });
  } finally {
    buscandoPara = '';
  }
}

export function useClima(perfil: Perfil | null): SituacaoClima & { recarregar: () => void } {
  const s = useSyncExternalStore(
    (o) => {
      ouvintes.add(o);
      return () => ouvintes.delete(o);
    },
    () => situacao,
    () => situacao,
  );
  const lugar = perfil
    ? `${perfil.endereco.cep}|${perfil.endereco.cidade}|${perfil.endereco.uf}|${perfil.municipioId ?? ''}|${perfil.coords ? chaveDe(perfil.coords) : ''}|${perfil.coordsPorCep ? '1' : '0'}`
    : '';
  const buscar = useEffectEvent((forcar: boolean) => {
    if (perfil) void carregar(perfil, forcar);
  });
  useEffect(() => {
    if (!lugar) return;
    buscar(false);
    const voltou = () => buscar(true);
    window.addEventListener('online', voltou);
    return () => window.removeEventListener('online', voltou);
  }, [lugar]);
  return { ...s, recarregar: () => perfil && void carregar(perfil, true) };
}
