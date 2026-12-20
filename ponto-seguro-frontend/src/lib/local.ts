import municipiosJson from '../data/municipios.json';
import type { Endereco, Municipio, Perfil, Regiao, RiscoLocal } from './types';

export const MUNICIPIOS_EXEMPLO = municipiosJson as Municipio[];

export const UFS: { uf: string; nome: string; regiao: Regiao }[] = [
  { uf: 'AC', nome: 'Acre', regiao: 'Norte' },
  { uf: 'AL', nome: 'Alagoas', regiao: 'Nordeste' },
  { uf: 'AP', nome: 'Amapá', regiao: 'Norte' },
  { uf: 'AM', nome: 'Amazonas', regiao: 'Norte' },
  { uf: 'BA', nome: 'Bahia', regiao: 'Nordeste' },
  { uf: 'CE', nome: 'Ceará', regiao: 'Nordeste' },
  { uf: 'DF', nome: 'Distrito Federal', regiao: 'Centro-Oeste' },
  { uf: 'ES', nome: 'Espírito Santo', regiao: 'Sudeste' },
  { uf: 'GO', nome: 'Goiás', regiao: 'Centro-Oeste' },
  { uf: 'MA', nome: 'Maranhão', regiao: 'Nordeste' },
  { uf: 'MT', nome: 'Mato Grosso', regiao: 'Centro-Oeste' },
  { uf: 'MS', nome: 'Mato Grosso do Sul', regiao: 'Centro-Oeste' },
  { uf: 'MG', nome: 'Minas Gerais', regiao: 'Sudeste' },
  { uf: 'PA', nome: 'Pará', regiao: 'Norte' },
  { uf: 'PB', nome: 'Paraíba', regiao: 'Nordeste' },
  { uf: 'PR', nome: 'Paraná', regiao: 'Sul' },
  { uf: 'PE', nome: 'Pernambuco', regiao: 'Nordeste' },
  { uf: 'PI', nome: 'Piauí', regiao: 'Nordeste' },
  { uf: 'RJ', nome: 'Rio de Janeiro', regiao: 'Sudeste' },
  { uf: 'RN', nome: 'Rio Grande do Norte', regiao: 'Nordeste' },
  { uf: 'RS', nome: 'Rio Grande do Sul', regiao: 'Sul' },
  { uf: 'RO', nome: 'Rondônia', regiao: 'Norte' },
  { uf: 'RR', nome: 'Roraima', regiao: 'Norte' },
  { uf: 'SC', nome: 'Santa Catarina', regiao: 'Sul' },
  { uf: 'SP', nome: 'São Paulo', regiao: 'Sudeste' },
  { uf: 'SE', nome: 'Sergipe', regiao: 'Nordeste' },
  { uf: 'TO', nome: 'Tocantins', regiao: 'Norte' },
];

export function regiaoDaUf(uf: string): Regiao | undefined {
  return UFS.find((u) => u.uf === uf.toUpperCase())?.regiao;
}

export const RISCOS_POR_REGIAO: Record<Regiao, RiscoLocal[]> = {
  Sul: [
    { risco: 'chuva', nivel: 'alto', epoca: 'o ano todo, mais de mai a out', resumo: 'Chuva de vários dias enche os rios e alaga as partes baixas.' },
    { risco: 'vendaval', nivel: 'alto', epoca: 'jun a out', resumo: 'Ciclones e temporais derrubam árvores, arrancam telhados e cortam a luz.' },
    { risco: 'deslizamento', nivel: 'moderado', epoca: 'depois de chuva forte', resumo: 'Terra encharcada pode descer em morros e barrancos.' },
    { risco: 'frio', nivel: 'moderado', epoca: 'jun a ago', resumo: 'Ondas de frio são perigosas para idosos, bebês e quem está na rua.' },
    { risco: 'dengue', nivel: 'moderado', epoca: 'fev a mai', resumo: 'Água parada depois da chuva cria mosquito.' },
  ],
  Sudeste: [
    { risco: 'chuva', nivel: 'alto', epoca: 'nov a mar', resumo: 'Temporais de verão alagam ruas e enchem córregos muito rápido.' },
    { risco: 'deslizamento', nivel: 'alto', epoca: 'nov a mar', resumo: 'Nos morros, a chuva forte pode derrubar terra e casas.' },
    { risco: 'dengue', nivel: 'alto', epoca: 'fev a mai', resumo: 'Calor e chuva juntos aumentam muito os casos.' },
    { risco: 'calor', nivel: 'moderado', epoca: 'set a mar', resumo: 'Muitos dias de calor forte fazem mal a idosos, bebês e doentes.' },
    { risco: 'vendaval', nivel: 'moderado', epoca: 'set a mar', resumo: 'Temporais com vento forte e granizo.' },
  ],
  'Centro-Oeste': [
    { risco: 'calor', nivel: 'alto', epoca: 'ago a out', resumo: 'Dias muito quentes e secos, com ar seco que faz mal.' },
    { risco: 'fumaca', nivel: 'alto', epoca: 'jul a out', resumo: 'Queimadas enchem o ar de fumaça e podem chegar perto das casas.' },
    { risco: 'seca', nivel: 'moderado', epoca: 'mai a set', resumo: 'Meses sem chuva e ar muito seco.' },
    { risco: 'dengue', nivel: 'alto', epoca: 'fev a mai', resumo: 'Na época de chuva, os casos sobem muito.' },
    { risco: 'chuva', nivel: 'moderado', epoca: 'nov a mar', resumo: 'Temporais fortes alagam ruas rapidamente.' },
  ],
  Nordeste: [
    { risco: 'seca', nivel: 'alto', epoca: 'jun a jan', resumo: 'Muito tempo sem chuva. Os açudes secam e falta água.' },
    { risco: 'calor', nivel: 'alto', epoca: 'set a mar', resumo: 'Calor forte e seco, perigoso para idosos, bebês e doentes.' },
    { risco: 'dengue', nivel: 'alto', epoca: 'fev a jun', resumo: 'Água guardada sem tampa cria mosquito.' },
    { risco: 'chuva', nivel: 'moderado', epoca: 'abr a jul, no litoral', resumo: 'Chuva forte alaga ruas e pode fazer a terra do morro descer.' },
    { risco: 'deslizamento', nivel: 'moderado', epoca: 'abr a jul, no litoral', resumo: 'Casas nos morros correm risco com chuva forte.' },
  ],
  Norte: [
    { risco: 'chuva', nivel: 'alto', epoca: 'fev a jun', resumo: 'Os rios enchem e alagam bairros e comunidades na beira do rio.' },
    { risco: 'fumaca', nivel: 'alto', epoca: 'jul a nov', resumo: 'Queimadas deixam o ar ruim por semanas.' },
    { risco: 'seca', nivel: 'moderado', epoca: 'ago a nov', resumo: 'Com o rio baixo, o barco não passa e falta água e comida.' },
    { risco: 'calor', nivel: 'moderado', epoca: 'ago a nov', resumo: 'Calor forte junto com a fumaça.' },
    { risco: 'dengue', nivel: 'moderado', epoca: 'dez a mai', resumo: 'Na época de chuva, os casos sobem.' },
  ],
};

/**
 * A pergunta sobre área de risco, com os exemplos que fazem sentido na região
 * (rio e rua que alaga, morro, mato que pega fogo).
 */
export function perguntaAreaDeRisco(regiao: Regiao | undefined): string {
  const riscos = regiao ? RISCOS_POR_REGIAO[regiao].filter((r) => r.nivel !== 'baixo').map((r) => r.risco) : ['chuva', 'deslizamento'];
  const lugares = [
    ...(riscos.includes('chuva') ? ['rio'] : []),
    ...(riscos.includes('deslizamento') ? ['morro'] : []),
    ...(riscos.includes('fumaca') ? ['mato que pega fogo'] : []),
    ...(riscos.includes('chuva') ? ['rua que já alagou'] : []),
  ];
  if (lugares.length === 0) return 'A casa fica num lugar que a Defesa Civil diz que é de risco?';
  const lista = lugares.length === 1 ? lugares[0] : `${lugares.slice(0, -1).join(', ')} ou ${lugares.at(-1)}`;
  return `A casa fica perto de ${lista}?`;
}

export function localDoPerfil(perfil: Perfil): Municipio {
  const exemplo = MUNICIPIOS_EXEMPLO.find((m) => m.id === perfil.municipioId);
  if (exemplo) return exemplo;
  return {
    id: `${perfil.endereco.uf}-${perfil.endereco.cidade}`.toLowerCase(),
    nome: perfil.endereco.cidade,
    regiao: perfil.regiao,
    populacao: 0,
    riscos: RISCOS_POR_REGIAO[perfil.regiao],
    bairros: [],
    postos: [],
  };
}

export function ehExemplo(perfil: Perfil): boolean {
  return MUNICIPIOS_EXEMPLO.some((m) => m.id === perfil.municipioId);
}

export function enderecoCurto(e: Endereco): string {
  const cidade = e.uf ? `${e.cidade} – ${e.uf}` : e.cidade;
  return [e.bairro, cidade].filter(Boolean).join(', ');
}

export function soDigitos(texto: string): string {
  return texto.replace(/\D/g, '');
}

export function mascaraCep(texto: string): string {
  const d = soDigitos(texto).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

export type ResultadoCep =
  | { ok: true; endereco: Endereco; regiao: Regiao }
  | { ok: false; motivo: 'invalido' | 'nao-encontrado' | 'sem-conexao' };

export async function buscarCep(cep: string, fetcher: typeof fetch = fetch): Promise<ResultadoCep> {
  const d = soDigitos(cep);
  if (d.length !== 8) return { ok: false, motivo: 'invalido' };
  try {
    const resp = await fetcher(`https://viacep.com.br/ws/${d}/json/`);
    if (!resp.ok) return { ok: false, motivo: resp.status === 400 ? 'invalido' : 'sem-conexao' };
    const j = (await resp.json()) as { erro?: unknown; logradouro?: string; bairro?: string; localidade?: string; uf?: string; ibge?: string };
    const regiao = j.uf ? regiaoDaUf(j.uf) : undefined;
    if (j.erro || !j.localidade || !regiao) return { ok: false, motivo: 'nao-encontrado' };
    return {
      ok: true,
      regiao,
      endereco: { cep: d, rua: j.logradouro ?? '', bairro: j.bairro ?? '', cidade: j.localidade, uf: j.uf!.toUpperCase(), ibge: j.ibge },
    };
  } catch {
    return { ok: false, motivo: 'sem-conexao' };
  }
}

export function linkMapa(busca: string, e: Endereco): string {
  const onde = e.cep ? mascaraCep(e.cep) : enderecoCurto(e);
  return `https://www.google.com/maps/search/${encodeURIComponent(`${busca} perto de ${onde}`)}`;
}
