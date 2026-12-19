import type { GuiaId } from './guias';

export interface OrientacaoSpSempreAlerta {
  slug: string;
  titulo: string;
  url: string;
  iconeUrl: string;
  guiaId?: GuiaId;
  rotaLocal: string;
}

export const ORIENTACOES_SP_SEMPRE_ALERTA: readonly OrientacaoSpSempreAlerta[] = [
  {
    slug: 'tempestades-raios-e-granizo',
    titulo: 'Tempestades, raios e granizo',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/tempestades-raios-e-granizo/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-01-v3.png',
    guiaId: 'tempestade',
    rotaLocal: 'guias/tempestade',
  },
  {
    slug: 'vendaval',
    titulo: 'Vendaval',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/vendaval/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-02-v3.png',
    guiaId: 'vendaval',
    rotaLocal: 'guias/vendaval',
  },
  {
    slug: 'calor-extremo',
    titulo: 'Calor extremo',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/calor-extremo/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-03-v3.png',
    guiaId: 'calor',
    rotaLocal: 'guias/calor',
  },
  {
    slug: 'deslizamentos',
    titulo: 'Deslizamentos',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/deslizamentos/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-04-v3.png',
    guiaId: 'deslizamento',
    rotaLocal: 'guias/deslizamento',
  },
  {
    slug: 'queda-de-energia',
    titulo: 'Queda de energia',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/queda-de-energia/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-05-v3.png',
    guiaId: 'sem-energia',
    rotaLocal: 'guias/sem-energia',
  },
  {
    slug: 'estiagem',
    titulo: 'Estiagem',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/estiagem/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-06-v3.png',
    guiaId: 'seca',
    rotaLocal: 'guias/seca',
  },
  {
    slug: 'inundacoes',
    titulo: 'Inundações',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/inundacoes/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-07-v3.png',
    guiaId: 'enchente',
    rotaLocal: 'guias/enchente',
  },
  {
    slug: 'afogamento',
    titulo: 'Afogamento',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/afogamento/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-08-v3.png',
    guiaId: 'afogamento',
    rotaLocal: 'guias/afogamento',
  },
  {
    slug: 'incendios-florestais',
    titulo: 'Incêndios florestais',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/incendios-florestais/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-09-v3.png',
    guiaId: 'fumaca',
    rotaLocal: 'guias/fumaca',
  },
  {
    slug: 'produtos-perigosos',
    titulo: 'Produtos perigosos',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/produtos-perigosos/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-10-v3.png',
    guiaId: 'produtos-perigosos',
    rotaLocal: 'guias/produtos-perigosos',
  },
  {
    slug: 'baixas-temperaturas',
    titulo: 'Baixas temperaturas',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/baixas-temperaturas/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-11-v3.png',
    guiaId: 'frio',
    rotaLocal: 'guias/frio',
  },
  {
    slug: 'plano-familiar-de-emergencia',
    titulo: 'Plano familiar de emergência',
    url: 'https://www.spsemprealerta.sp.gov.br/orientacoes/plano-familiar-de-emergencia/',
    iconeUrl: 'https://www.spsemprealerta.sp.gov.br/wp-content/themes/area-structure/assets/images/orientation-12-v3.png',
    rotaLocal: 'plano',
  },
] as const;

export const URL_PLANO_FAMILIAR_SP =
  'https://www.spsemprealerta.sp.gov.br/orientacoes/plano-familiar-de-emergencia/';

export function orientacaoSpPorGuiaId(guiaId: GuiaId): OrientacaoSpSempreAlerta | undefined {
  return ORIENTACOES_SP_SEMPRE_ALERTA.find((o) => o.guiaId === guiaId);
}

export const ALERTAS_DEFESA_CIVIL_SP = {
  titulo: 'Por que ficar atento aos alertas?',
  descricao:
    'A prevenção é a melhor forma de proteger vidas e minimizar danos. Com os alertas da Defesa Civil, você fica informado em tempo real e pode agir com segurança diante de possíveis desastres naturais.',
  portalUrl: 'https://www.spsemprealerta.sp.gov.br/',
  sms: {
    titulo: 'SMS',
    subtitulo: 'Receba alertas gratuitamente',
    rotulo: 'Envie seu CEP para',
    numero: '40199',
  },
  telefones: {
    titulo: 'Telefone',
    itens: [
      { nome: 'Corpo de Bombeiros', numero: '193' },
      { nome: 'Defesa Civil', numero: '199' },
    ],
  },
  whatsapp: {
    titulo: 'WhatsApp',
    descricao: 'Acompanhe a Defesa Civil no canal do WhatsApp',
    rotuloBotao: 'Entrar',
    url: 'https://whatsapp.com/channel/0029Va82eMo2f3EKUyTC6822',
  },
} as const;

export interface CanaisDefesaCivilRegional {
  uf?: string;
  orgaoCurto: string;
  nomeCompleto: string;
  descricao: string;
  portalNome: string;
  portalUrl: string;
  operacaoElNino?: { rotulo: string; url: string };
  whatsapp: {
    rotuloCurto: string;
    descricao: string;
    rotuloBotao: string;
    url: string;
  };
}

const WHATSAPP_NACIONAL = {
  rotuloCurto: 'Alertas no WhatsApp',
  descricao: 'Receba alertas da Defesa Civil Nacional no WhatsApp (envie "Olá" e seu CEP)',
  rotuloBotao: 'Abrir WhatsApp',
  url: 'https://wa.me/556120344611',
} as const;

const PORTAL_NACIONAL = 'https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil';

const ESTADOS_DEFESA_CIVIL: Record<
  string,
  {
    nome: string;
    portalNome?: string;
    portalUrl: string;
    operacaoElNino?: { rotulo: string; url: string };
    whatsapp?: { rotuloCurto: string; descricao: string; rotuloBotao: string; url: string };
  }
> = {
  SP: {
    nome: 'São Paulo',
    portalNome: 'SP Sempre Alerta',
    portalUrl: 'https://www.spsemprealerta.sp.gov.br/',
    operacaoElNino: {
      rotulo: 'Operação El Niño — SP Sempre Alerta',
      url: 'https://www.spsemprealerta.sp.gov.br/operacao-el-nino/',
    },
    whatsapp: {
      rotuloCurto: 'Canal no WhatsApp',
      descricao: 'Acompanhe a Defesa Civil de São Paulo no canal do WhatsApp',
      rotuloBotao: 'Entrar',
      url: 'https://whatsapp.com/channel/0029Va82eMo2f3EKUyTC6822',
    },
  },
  SC: {
    nome: 'Santa Catarina',
    portalUrl: 'https://defesacivil.sc.gov.br/',
    whatsapp: {
      rotuloCurto: 'Canal no WhatsApp',
      descricao: 'Acompanhe a Defesa Civil de Santa Catarina no canal do WhatsApp',
      rotuloBotao: 'Entrar',
      url: 'https://whatsapp.com/channel/0029VagXA5V3GJP04QTwmx0j',
    },
  },
  PR: {
    nome: 'Paraná',
    portalUrl: 'https://www.defesacivil.pr.gov.br/',
    whatsapp: {
      rotuloCurto: 'Canal no WhatsApp',
      descricao: 'Acompanhe a Defesa Civil do Paraná no canal do WhatsApp',
      rotuloBotao: 'Entrar',
      url: 'https://whatsapp.com/channel/0029Vb9frvDChq6KMkoPay1B',
    },
  },
  RS: { nome: 'Rio Grande do Sul', portalUrl: 'https://www.defesacivil.rs.gov.br/' },
  RJ: { nome: 'Rio de Janeiro', portalUrl: 'https://www.defesacivil.rj.gov.br/' },
  MG: { nome: 'Minas Gerais', portalUrl: 'https://www.defesacivil.mg.gov.br/' },
  BA: { nome: 'Bahia', portalUrl: 'https://www.defesacivil.ba.gov.br/' },
  PE: { nome: 'Pernambuco', portalUrl: 'https://www.defesacivil.pe.gov.br/' },
  CE: { nome: 'Ceará', portalUrl: 'https://www.defesacivil.ce.gov.br/' },
  DF: { nome: 'Distrito Federal', portalUrl: 'https://www.defesacivil.df.gov.br/' },
  GO: { nome: 'Goiás', portalUrl: 'https://www.bombeiros.go.gov.br/' },
  ES: { nome: 'Espírito Santo', portalUrl: 'https://defesacivil.es.gov.br/' },
  AM: { nome: 'Amazonas', portalUrl: 'https://www.defesacivil.am.gov.br/' },
  PA: { nome: 'Pará', portalUrl: 'https://www.defesacivil.pa.gov.br/' },
};

export function canaisDefesaCivilPorUf(uf?: string): CanaisDefesaCivilRegional {
  const codigo = uf?.trim().toUpperCase();
  const estado = codigo ? ESTADOS_DEFESA_CIVIL[codigo] : undefined;

  if (estado && codigo) {
    return {
      uf: codigo,
      orgaoCurto: `Defesa Civil ${codigo}`,
      nomeCompleto: `Defesa Civil de ${estado.nome}`,
      descricao: `A prevenção é a melhor forma de proteger vidas e minimizar danos. Com os alertas da Defesa Civil de ${estado.nome}, você fica informado em tempo real e pode agir com segurança diante de possíveis desastres naturais.`,
      portalNome: estado.portalNome ?? `Portal Defesa Civil ${codigo}`,
      portalUrl: estado.portalUrl,
      operacaoElNino: estado.operacaoElNino,
      whatsapp: estado.whatsapp ?? WHATSAPP_NACIONAL,
    };
  }

  return {
    uf: codigo || undefined,
    orgaoCurto: codigo ? `Defesa Civil ${codigo}` : 'Defesa Civil Nacional',
    nomeCompleto: 'Defesa Civil Nacional',
    descricao: ALERTAS_DEFESA_CIVIL_SP.descricao,
    portalNome: 'Defesa Civil Nacional (gov.br)',
    portalUrl: PORTAL_NACIONAL,
    whatsapp: WHATSAPP_NACIONAL,
  };
}

export function linkSmsDefesaCivil(cep?: string): string {
  const limpo = cep?.replace(/\D/g, '') ?? '';
  if (limpo.length === 8) {
    return `sms:${ALERTAS_DEFESA_CIVIL_SP.sms.numero}?body=${encodeURIComponent(limpo)}`;
  }
  return `sms:${ALERTAS_DEFESA_CIVIL_SP.sms.numero}`;
}
