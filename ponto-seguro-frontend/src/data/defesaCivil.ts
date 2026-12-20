import { soDigitos } from '../lib/local';
import type { GuiaId } from './guias';

/*
 * Canais oficiais da Defesa Civil.
 * Os textos dos guias seguem as orientações do SP Sempre Alerta (Defesa Civil de SP), e isso fica nas fontes.
 * Os links "oficiais" seguem o estado de quem usa: SP vê o SP Sempre Alerta, os outros veem a Defesa Civil do
 * próprio estado ou a Nacional (veja linkOficial, no fim do arquivo).
 */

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

/** Canais que valem no Brasil todo: o SMS 40199 e os números de emergência. */
export const ALERTAS_DEFESA_CIVIL = {
  titulo: 'Por que ficar atento aos alertas?',
  descricao:
    'A prevenção é a melhor forma de proteger vidas e minimizar danos. Com os alertas da Defesa Civil, você fica informado em tempo real e pode agir com segurança diante de possíveis desastres naturais.',
  sms: {
    titulo: 'SMS',
    subtitulo: 'Receba alertas gratuitamente',
    rotulo: 'Envie seu CEP para',
    numero: '40199',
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

/**
 * Portais das Defesas Civis estaduais. Conferidos em dezembro de 2026 contra a lista oficial da Defesa Civil de MG
 * (mg.gov.br/defesacivil/pagina/defesas-civis-estaduais), abrindo cada endereço.
 */
const ESTADOS_DEFESA_CIVIL: Record<
  string,
  {
    nome: string;
    /** Como se diz "Defesa Civil ___ Estado": do Paraná, da Bahia, de Goiás (o padrão). */
    de?: 'do' | 'da' | 'de';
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
    de: 'do',
    portalUrl: 'https://www.defesacivil.pr.gov.br/',
    whatsapp: {
      rotuloCurto: 'Canal no WhatsApp',
      descricao: 'Acompanhe a Defesa Civil do Paraná no canal do WhatsApp',
      rotuloBotao: 'Entrar',
      url: 'https://whatsapp.com/channel/0029Vb9frvDChq6KMkoPay1B',
    },
  },
  RS: { nome: 'Rio Grande do Sul', de: 'do', portalUrl: 'https://www.defesacivil.rs.gov.br/' },
  RJ: { nome: 'Rio de Janeiro', de: 'do', portalUrl: 'https://www.defesacivil.rj.gov.br/' },
  MG: { nome: 'Minas Gerais', portalUrl: 'https://www.mg.gov.br/defesacivil' },
  BA: { nome: 'Bahia', de: 'da', portalUrl: 'https://www.ba.gov.br/defesacivil/' },
  PE: { nome: 'Pernambuco', portalUrl: 'https://www.defesacivil.pe.gov.br/' },
  CE: { nome: 'Ceará', de: 'do', portalUrl: 'https://www.ce.gov.br/defesacivil/' },
  DF: { nome: 'Distrito Federal', de: 'do', portalUrl: 'https://www.defesacivil.df.gov.br/' },
  GO: { nome: 'Goiás', portalNome: 'Defesa Civil no site dos Bombeiros de Goiás', portalUrl: 'https://www.bombeiros.go.gov.br/defesa-civil' },
  ES: { nome: 'Espírito Santo', de: 'do', portalUrl: 'https://defesacivil.es.gov.br/' },
  AM: { nome: 'Amazonas', de: 'do', portalUrl: 'https://www.defesacivil.am.gov.br/' },
  PA: { nome: 'Pará', de: 'do', portalUrl: 'https://defesacivil.pa.gov.br/' },
  AC: { nome: 'Acre', de: 'do', portalUrl: 'https://defesacivil.ac.gov.br/' },
  AL: { nome: 'Alagoas', portalUrl: 'https://defesacivil.al.gov.br/' },
  // O site do Amapá só abre sem https (conferido em dezembro de 2026).
  AP: { nome: 'Amapá', de: 'do', portalUrl: 'http://defesacivil.ap.gov.br/' },
  MA: { nome: 'Maranhão', de: 'do', portalUrl: 'https://www.defesacivil.ma.gov.br/' },
  MT: { nome: 'Mato Grosso', portalUrl: 'https://www.defesacivil.mt.gov.br/' },
  MS: { nome: 'Mato Grosso do Sul', portalUrl: 'https://www.defesacivil.ms.gov.br/' },
  PI: { nome: 'Piauí', de: 'do', portalUrl: 'https://portal.pi.gov.br/defesacivil/' },
  // Em Rondônia e Roraima a Defesa Civil estadual fica no Corpo de Bombeiros, que não tem página própria para ela.
  RO: { nome: 'Rondônia', portalNome: 'Corpo de Bombeiros de Rondônia (Defesa Civil)', portalUrl: 'https://www.cbm.ro.gov.br/' },
  RR: { nome: 'Roraima', portalNome: 'Corpo de Bombeiros de Roraima (Defesa Civil)', portalUrl: 'https://cbm.rr.gov.br/' },
  SE: { nome: 'Sergipe', portalUrl: 'https://defesacivil.se.gov.br/' },
  TO: { nome: 'Tocantins', de: 'do', portalUrl: 'https://www.to.gov.br/defesacivil/' },
  // Paraíba e Rio Grande do Norte só têm perfil em rede social: ficam com a Defesa Civil Nacional.
};

export function canaisDefesaCivilPorUf(uf?: string): CanaisDefesaCivilRegional {
  const codigo = uf?.trim().toUpperCase();
  const estado = codigo ? ESTADOS_DEFESA_CIVIL[codigo] : undefined;

  if (estado && codigo) {
    const nomeCompleto = `Defesa Civil ${estado.de ?? 'de'} ${estado.nome}`;
    return {
      uf: codigo,
      orgaoCurto: `Defesa Civil ${codigo}`,
      nomeCompleto,
      descricao: `A prevenção é a melhor forma de proteger vidas e minimizar danos. Com os alertas da ${nomeCompleto}, você fica informado em tempo real e pode agir com segurança diante de possíveis desastres naturais.`,
      portalNome: estado.portalNome ?? `Portal Defesa Civil ${codigo}`,
      portalUrl: estado.portalUrl,
      operacaoElNino: estado.operacaoElNino,
      whatsapp: estado.whatsapp ?? WHATSAPP_NACIONAL,
    };
  }

  return {
    uf: codigo || undefined,
    // O link é o da Nacional, então o título também: nada de "Defesa Civil PB" levando ao site federal.
    orgaoCurto: 'Defesa Civil Nacional',
    nomeCompleto: 'Defesa Civil Nacional',
    descricao: ALERTAS_DEFESA_CIVIL.descricao,
    portalNome: 'Defesa Civil Nacional (gov.br)',
    portalUrl: PORTAL_NACIONAL,
    whatsapp: WHATSAPP_NACIONAL,
  };
}

export function linkSmsDefesaCivil(cep?: string): string {
  const limpo = soDigitos(cep ?? '');
  if (limpo.length === 8) {
    return `sms:${ALERTAS_DEFESA_CIVIL.sms.numero}?body=${encodeURIComponent(limpo)}`;
  }
  return `sms:${ALERTAS_DEFESA_CIVIL.sms.numero}`;
}

export interface LinkOficial {
  url: string;
  /** Frase do link, por exemplo "Ver orientações da Defesa Civil de Minas Gerais". */
  rotulo: string;
  /** Para botões pequenos: "Guia oficial" ou "Defesa Civil MG". */
  rotuloCurto: string;
  /** true para quem mora em SP: aí o app também mostra as páginas do SP Sempre Alerta. */
  sp: boolean;
}

/**
 * Link oficial certo para quem mora no estado `uf`, sobre um guia ou o plano familiar.
 * Só quem mora em SP vai para as páginas do SP Sempre Alerta. Os outros vão para o portal da Defesa Civil do
 * estado (ou a Nacional, quando o app não conhece o portal do estado ou não sabe onde a pessoa mora).
 */
export function linkOficial(uf: string | undefined, assunto: { guiaId?: GuiaId; planoFamiliar?: boolean } = {}): LinkOficial {
  const canais = canaisDefesaCivilPorUf(uf);
  if (canais.uf === 'SP') {
    const orientacao = assunto.guiaId ? orientacaoSpPorGuiaId(assunto.guiaId) : undefined;
    if (orientacao) {
      return { url: orientacao.url, rotulo: `Ver orientação oficial: ${orientacao.titulo} (SP Sempre Alerta)`, rotuloCurto: 'Guia oficial', sp: true };
    }
    if (assunto.planoFamiliar) {
      return { url: URL_PLANO_FAMILIAR_SP, rotulo: 'Ver orientação oficial: Plano familiar de emergência (SP Sempre Alerta)', rotuloCurto: 'Guia oficial', sp: true };
    }
  }
  return {
    url: canais.portalUrl,
    rotulo: `Ver orientações da ${canais.nomeCompleto}`,
    rotuloCurto: canais.orgaoCurto,
    sp: canais.uf === 'SP',
  };
}
