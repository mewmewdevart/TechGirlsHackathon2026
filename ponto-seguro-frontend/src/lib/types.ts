export type RiscoId = 'chuva' | 'deslizamento' | 'vendaval' | 'calor' | 'frio' | 'seca' | 'fumaca' | 'dengue';

export type Nivel = 'alto' | 'moderado' | 'baixo';

export type Regiao = 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul';

export interface RiscoLocal {
  risco: RiscoId;
  nivel: Nivel;
  epoca: string;
  resumo: string;
}

export interface Bairro {
  id: string;
  nome: string;
  lat: number;
  lng: number;
  areaDeRisco?: boolean;
}

export type TipoPosto = 'UBS' | 'UPA' | 'Hospital' | 'Abrigo';

export interface Posto {
  id: string;
  tipo: TipoPosto;
  nome: string;
  endereco: string;
  telefone: string;
  horario: string;
  aberto24h: boolean;
  lat: number;
  lng: number;
  servicos: string[];
}

export interface Municipio {
  id: string;
  nome: string;
  regiao: Regiao;
  populacao: number;
  riscos: RiscoLocal[];
  bairros: Bairro[];
  postos: Posto[];
}

export type MembroTipo = 'idoso' | 'crianca' | 'bebe' | 'gestante' | 'cronico' | 'pcd' | 'pet';

export interface Endereco {
  cep: string;
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
  ibge?: string;
}

export interface Perfil {
  endereco: Endereco;
  regiao: Regiao;
  municipioId?: string;
  coords?: { lat: number; lng: number };
  coordsPorCep?: boolean;
  pessoas: number;
  membros: Partial<Record<MembroTipo, number>>;
  areaDeRisco: 'sim' | 'nao' | 'nao-sei';
  criadoEm: string;
}

export interface Contato {
  id: string;
  nome: string;
  relacao: string;
  telefone: string;
}

export interface Responsabilidade {
  id: string;
  quem: string;
  cuidaDe: string;
}

export interface PlanoFamiliar {
  contatos: Contato[];
  pontoPerto: string;
  pontoLonge: string;
  rotaSaida: string;
  responsabilidades: Responsabilidade[];
  observacoes: string;
}

/** Ajustes do aparelho (leitura e notificações). São da pessoa e do aparelho, não do plano. */
export interface Preferencias {
  /** Tamanho do texto em % do normal (um dos valores de TAMANHOS_TEXTO). */
  tamanhoTexto: number;
  altoContraste: boolean;
  destacarLinks: boolean;
  reduzirAnimacoes: boolean;
  espacoLinhas: boolean;
  somNotificacoes: boolean;
}

export interface Estado {
  versao: 2;
  perfil: Perfil | null;
  tarefasFeitas: Record<string, string>;
  kitTenho: Record<string, boolean>;
  plano: PlanoFamiliar;
  preferencias: Preferencias;
  missao: { semana: string; tarefaId: string } | null;
}
