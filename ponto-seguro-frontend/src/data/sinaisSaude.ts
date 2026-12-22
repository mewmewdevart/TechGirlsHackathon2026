import type { MembroTipo, RiscoId } from '../lib/types';
import type { GuiaId } from './guias';

/**
 * Quando procurar a UBS (posto de saúde) e quando ir à UPA ou ligar 192, depois de um desastre climático.
 * Linguagem simples, baseada nas orientações do Ministério da Saúde. Não é diagnóstico: só diz aonde ir.
 */
export interface SinalSaude {
  id: string;
  titulo: string;
  /** Em que situação o problema aparece. */
  quando: string;
  riscos: RiscoId[];
  /** O que dá para fazer em casa enquanto observa. */
  emCasa: string[];
  /** Procure a UBS (posto de saúde) se… */
  ubs: string[];
  /** Vá à UPA ou ligue 192 se… */
  urgente: string[];
  /** O que contar no atendimento. */
  conte?: string;
  guia?: GuiaId;
  fonte: string;
}

export const REVISADO_SAUDE_EM = 'dez/2026';

const FONTE_MS = 'Ministério da Saúde: orientações à população';

export const SINAIS_SAUDE: SinalSaude[] = [
  {
    id: 'leptospirose',
    titulo: 'Leptospirose (doença da urina do rato)',
    quando: 'Até 30 dias depois de pisar ou encostar na água ou na lama da enchente.',
    riscos: ['chuva'],
    emCasa: [
      'Não tome remédio por conta própria. Remédio para dor pode esconder os sinais da doença.',
      'Beba bastante água.',
    ],
    ubs: [
      'Febre, dor de cabeça e dor no corpo, principalmente na batata da perna.',
      'Cansaço muito forte, vômito ou diarreia junto com a febre.',
    ],
    urgente: [
      'Olho ou pele amarelados.',
      'Xixi muito escuro ou quase nenhum xixi.',
      'Sangramento no nariz, na gengiva ou tosse com sangue.',
      'Falta de ar.',
    ],
    conte: 'Conte que teve contato com água ou lama da enchente, e quando foi.',
    guia: 'enchente',
    fonte: 'Ministério da Saúde: leptospirose',
  },
  {
    id: 'diarreia',
    titulo: 'Diarreia e desidratação',
    quando: 'Depois de beber água ou comer algo que pode ter encostado na água da enchente, ou quando falta água limpa.',
    riscos: ['chuva', 'seca'],
    emCasa: [
      'Beba soro de reidratação aos poucos, depois de cada vez que for ao banheiro. O posto e a farmácia popular dão o soro de graça.',
      'Continue comendo. Bebê continua mamando no peito.',
      'Para beber e cozinhar, use água fervida ou tratada com hipoclorito.',
    ],
    ubs: [
      'A diarreia dura mais de 2 dias ou piora.',
      'Vômito que volta toda vez que bebe algo.',
      'Sangue nas fezes ou febre.',
      'Muita sede, boca seca e pouco xixi.',
    ],
    urgente: [
      'Muito sono, moleza forte ou desmaio.',
      'Não consegue beber nada.',
      'Bebê com olhos fundos, moleira afundada ou que chora sem lágrima.',
    ],
    conte: 'Conte quantas vezes foi ao banheiro hoje e de onde veio a água que bebeu.',
    guia: 'enchente',
    fonte: 'Ministério da Saúde: doenças diarreicas agudas',
  },
  {
    id: 'calor',
    titulo: 'Calor forte: desidratação e insolação',
    quando: 'Em dias muito quentes, principalmente com idosos, bebês e quem toma remédio todo dia.',
    riscos: ['calor', 'seca'],
    emCasa: [
      'Beba água mesmo sem sede. Ofereça água sempre aos idosos e às crianças.',
      'Fique na sombra ou em lugar ventilado. Molhe o corpo com água fresca.',
    ],
    ubs: [
      'Tontura, dor de cabeça, câimbra ou cansaço que não passam depois de descansar na sombra.',
      'Xixi escuro e pouco.',
      'Quem toma remédio para pressão ou para urinar: pergunte no posto se precisa mudar algo nos dias de calor. Não pare o remédio sozinho.',
    ],
    urgente: [
      'Confusão, fala enrolada ou desmaio.',
      'Pele muito quente e seca, sem suor, ou febre alta.',
      'Convulsão (o corpo treme sem controle).',
    ],
    conte: 'Enquanto espera o 192: leve a pessoa para a sombra, molhe o corpo e abane. Não dê bebida se ela estiver confusa ou desmaiada.',
    guia: 'calor',
    fonte: 'Ministério da Saúde: cuidados com o calor',
  },
  {
    id: 'frio',
    titulo: 'Frio: hipotermia e problemas para respirar',
    quando: 'Em ondas de frio, principalmente com bebês, idosos e quem dorme na rua.',
    riscos: ['frio'],
    emCasa: [
      'Vista várias camadas de roupa, com gorro, meia e cobertor.',
      'Beba líquidos quentes e coma bem.',
      'Nunca use fogareiro, brasa ou aquecedor a gás em lugar fechado: o gás mata sem cheiro.',
    ],
    ubs: [
      'Tosse ou febre que não melhoram em 3 dias.',
      'Chiado no peito, ou asma e bronquite piorando.',
      'Bebê que não quer mamar.',
    ],
    urgente: [
      'Falta de ar, ou bebê respirando muito rápido, com as costelas afundando.',
      'Lábios ou pontas dos dedos roxos.',
      'Pessoa gelada, muito sonolenta ou confusa, ou que tremia e parou de tremer sem se aquecer.',
    ],
    guia: 'frio',
    fonte: FONTE_MS,
  },
  {
    id: 'fumaca',
    titulo: 'Fumaça e ar seco',
    quando: 'Quando há queimadas por perto ou muitos dias sem chuva.',
    riscos: ['fumaca', 'seca'],
    emCasa: [
      'Feche portas e janelas quando a fumaça chegar. Pano molhado ajuda a deixar o ar menos seco.',
      'Beba bastante água e lave o nariz com soro.',
      'Quem tem asma: deixe a bombinha sempre por perto.',
    ],
    ubs: [
      'Tosse, ardência nos olhos ou na garganta que não passam.',
      'Asma, bronquite ou doença do coração piorando.',
    ],
    urgente: [
      'Falta de ar ou chiado forte no peito.',
      'Dor ou aperto no peito.',
      'Lábios roxos.',
    ],
    conte: 'Leve as bombinhas e as receitas que usa.',
    guia: 'fumaca',
    fonte: FONTE_MS,
  },
  {
    id: 'dengue',
    titulo: 'Dengue',
    quando: 'Semanas depois da chuva, quando a água parada cria mosquito.',
    riscos: ['dengue', 'chuva'],
    emCasa: [
      'Beba muito líquido: água, suco, soro, água de coco.',
      'Não tome AAS (aspirina), ibuprofeno nem diclofenaco. Eles aumentam o risco de sangramento.',
    ],
    ubs: [
      'Febre alta de repente, com dor no corpo, dor atrás dos olhos ou manchas vermelhas na pele. Procure o posto logo no primeiro dia.',
    ],
    urgente: [
      'Dor forte na barriga que não passa.',
      'Vômito que não para.',
      'Sangramento no nariz ou na gengiva.',
      'Tontura ou desmaio ao levantar, ou muito cansaço e sono.',
    ],
    conte: 'Atenção: os sinais graves costumam aparecer quando a febre começa a baixar.',
    guia: 'dengue',
    fonte: 'Ministério da Saúde: dengue, sinais de alarme',
  },
  {
    id: 'machucados',
    titulo: 'Machucados, tétano e bichos peçonhentos',
    quando: 'Na limpeza da casa depois de enchente, deslizamento ou vendaval.',
    riscos: ['chuva', 'deslizamento', 'vendaval'],
    emCasa: [
      'Lave o machucado com água limpa e sabão.',
      'Limpe a casa de bota e luva de borracha. Bata o sapato antes de calçar.',
    ],
    ubs: [
      'Corte ou furo que encostou em água suja, lama, prego ou entulho: vá ao posto ver se a vacina contra tétano está em dia.',
      'Mordida de rato.',
    ],
    urgente: [
      'Picada de cobra, escorpião ou aranha: vá logo ao hospital ou à UPA. Não amarre, não corte e não chupe o lugar.',
      'Machucado vermelho, inchado e quente que se espalha, com pus ou febre.',
      'Corte fundo que não para de sangrar.',
    ],
    conte: 'Leve a caderneta de vacina, se tiver.',
    guia: 'enchente',
    fonte: 'Ministério da Saúde: tétano e acidentes por animais peçonhentos',
  },
  {
    id: 'mente',
    titulo: 'Medo, tristeza e falta de sono',
    quando: 'Depois de perder a casa, as coisas ou alguém querido, ou depois de um grande susto.',
    riscos: [],
    emCasa: [
      'Sentir medo, tristeza e dificuldade para dormir depois do susto é comum.',
      'Converse com alguém de confiança. Volte aos poucos para a rotina.',
      'Criança pode ter medo de chuva ou voltar a fazer xixi na cama. Tenha paciência e acolha.',
    ],
    ubs: [
      'A tristeza, o medo ou a falta de sono não passam depois de algumas semanas.',
      'Fica difícil trabalhar, cuidar da casa ou da família.',
      'Passou a beber mais ou usar remédio para dormir sem receita.',
    ],
    urgente: [
      'Pensar em se machucar ou em tirar a própria vida: ligue 188 (CVV, de graça, a qualquer hora) ou 192, ou vá à UPA.',
    ],
    fonte: 'Ministério da Saúde: saúde mental em desastres',
  },
];

/** Avisos extras para quem precisa de mais cuidado. Aparecem na ficha do agente de saúde. */
export const ALERTAS_POR_MEMBRO: Partial<Record<MembroTipo, string>> = {
  bebe: 'Bebê com febre, que não quer mamar, muito mole ou com a moleira afundada: leve logo à UPA.',
  gestante:
    'Grávida com sangramento, perda de líquido, dor forte na barriga, dor de cabeça forte com vista embaçada, ou que sente o bebê mexer menos: vá à maternidade ou à UPA.',
  idoso: 'Pessoa idosa confusa, mais sonolenta ou que parou de comer e beber: pode ser desidratação ou infecção. Procure atendimento no mesmo dia.',
  cronico: 'Não pare o remédio de uso diário. Se perdeu os remédios ou a receita, vá à UBS: lá dá para conseguir de novo.',
  pcd: 'Pessoa com deficiência ou acamada precisa de ajuda para sair cedo. Combine com a equipe da UBS e os vizinhos quem ajuda.',
  crianca: 'Criança com febre e manchas, muito mole ou com dificuldade para respirar: leve à UPA.',
};

/** O que levar quando for ao posto. */
export const LEVAR_AO_POSTO = [
  'Cartão do SUS e um documento com foto',
  'Receitas e os remédios que toma',
  'Caderneta de vacina',
  'Caderneta da gestante, se estiver grávida',
];

/** Sinais mais úteis primeiro: os dos riscos da região, depois os outros. Saúde mental fica sempre no fim. */
export function sinaisOrdenados(riscos: RiscoId[] = []): { daRegiao: SinalSaude[]; outros: SinalSaude[] } {
  const daRegiao = SINAIS_SAUDE.filter((s) => s.riscos.some((r) => riscos.includes(r)));
  return { daRegiao, outros: SINAIS_SAUDE.filter((s) => !daRegiao.includes(s)) };
}
