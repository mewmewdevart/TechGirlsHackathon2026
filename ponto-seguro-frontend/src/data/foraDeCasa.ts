import type { GuiaId } from './guias';

/**
 * "Estou fora de casa": o que fazer agora, conforme ONDE a pessoa está e O QUE está acontecendo.
 * Cada passo segue o formato dos guias: "Ação. Motivo" (ver lib/passos.ts, dividirPasso).
 * Texto baseado nas orientações gerais da Defesa Civil; precisa de validação antes de uso real.
 */

export type LugarId = 'pe' | 'carro' | 'transporte' | 'predio';
export type SituacaoId = 'agua' | 'temporal' | 'raios' | 'terra';

export const LUGARES: { id: LugarId; rotulo: string; detalhe: string }[] = [
  { id: 'pe', rotulo: 'Na rua, a pé', detalhe: 'Calçada, praça, ponto de ônibus' },
  { id: 'carro', rotulo: 'No carro ou na moto', detalhe: 'Avenida, rua, estrada' },
  { id: 'transporte', rotulo: 'No ônibus, trem ou metrô', detalhe: 'Dentro ou na estação' },
  { id: 'predio', rotulo: 'Num prédio', detalhe: 'Escola, trabalho, loja, shopping' },
];

export const SITUACOES: { id: SituacaoId; rotulo: string; detalhe: string; guia: GuiaId; ligar: string[] }[] = [
  { id: 'agua', rotulo: 'A água está subindo', detalhe: 'Rua alagando, enxurrada', guia: 'enchente', ligar: ['193', '192', '199'] },
  { id: 'temporal', rotulo: 'Temporal com vento forte', detalhe: 'Árvore, placa ou fio caindo', guia: 'vendaval', ligar: ['193', '192', '199'] },
  { id: 'raios', rotulo: 'Raios e trovões', detalhe: 'Tempestade chegando', guia: 'tempestade', ligar: ['193', '192'] },
  { id: 'terra', rotulo: 'Terra ou muro cedendo', detalhe: 'Barranco, encosta, muro rachando', guia: 'deslizamento', ligar: ['193', '199', '192'] },
];

export const PASSOS_FORA: Record<SituacaoId, Record<LugarId, string[]>> = {
  agua: {
    pe: [
      'Saia da água e vá para um lugar alto. Pode ser uma calçada alta, uma escada ou o andar de cima de um prédio aberto.',
      'Não atravesse água que corre. Um palmo de água correndo derruba uma pessoa.',
      'Fique longe de bueiro e boca de lobo. A tampa pode ter saído e a água puxa para dentro.',
      'Fique longe de poste e fio de luz. Água com fio caído pode dar choque.',
      'Espere a água baixar no lugar alto. Não volte para buscar coisas.',
    ],
    carro: [
      'Não entre na rua alagada. Volte e procure outro caminho. Você não vê o buraco nem a força da água.',
      'O carro parou na água? Não tente ligar de novo.',
      'A água está subindo em volta? Saia logo do carro, enquanto a porta ainda abre, e vá para um lugar alto.',
      'A porta não abre? Solte o seu cinto e o das crianças, abra ou quebre a janela e saia por ela. Se precisar, suba no teto e peça ajuda.',
      'Está de moto? Não atravesse. Se a água chegar, deixe a moto e vá a pé para um lugar alto.',
      'Fora do carro, fique longe de bueiro, árvore, poste e fio caído.',
    ],
    transporte: [
      'Siga o que o motorista ou o funcionário mandar. Eles têm rádio e sabem a saída mais segura.',
      'A água entrou no ônibus e ele parou? Desça junto com os outros e vá para um lugar alto. Ajude crianças, idosos e quem tem dificuldade para andar.',
      'No trem ou metrô parado, não desça nos trilhos sozinho. Espere a orientação.',
      'Estação enchendo de água? Saia pela saída que os funcionários indicarem. Não use elevador.',
      'Na rua, não atravesse a água para chegar ao ponto. Espere num lugar alto e coberto.',
    ],
    predio: [
      'Fique dentro e suba para um andar mais alto.',
      'Não vá para a garagem nem para o subsolo. Eles enchem primeiro.',
      'Não use elevador. Pode parar com você dentro se a luz cair.',
      'Não saia para buscar o carro. Carro se recupera, vida não.',
      'Avise a família que você está bem e onde está. Use mensagem para não ocupar a linha.',
    ],
  },
  temporal: {
    pe: [
      'Entre num prédio, loja ou estação fechada. Ponto de ônibus aberto não protege do vento.',
      'Fique longe de árvore, poste, placa, outdoor, andaime e muro. Eles podem cair com o vento.',
      'Viu fio caído? Não encoste e fique bem longe. Avise o 193.',
      'Proteja a cabeça com a bolsa ou a mochila. O vento joga telhas e galhos.',
      'Espere o vento parar antes de sair. Depois, olhe para cima e para o chão ao andar.',
    ],
    carro: [
      'Diminua a velocidade e ligue o pisca-alerta.',
      'Pare num lugar seguro, longe de árvore, poste, placa e encosta.',
      'Fique dentro do carro, com o cinto. O carro protege das coisas que voam.',
      'Caiu árvore ou fio de luz no carro? Fique dentro e ligue 193. O carro pode estar com energia.',
      'Só saia se tiver fogo. Pule com os pés juntos, sem encostar no carro e no chão ao mesmo tempo, e se afaste com passos curtos.',
      'Está de moto? Pare e procure abrigo num prédio. Não fique embaixo de árvore.',
    ],
    transporte: [
      'Fique sentado e segure firme. O motorista pode frear de repente.',
      'Se der, fique longe das janelas. O vidro pode quebrar.',
      'Ao descer, vá direto para um lugar fechado. Não espere embaixo de árvore ou de placa.',
      'Siga o que o motorista ou o funcionário mandar.',
    ],
    predio: [
      'Fique dentro, longe de janelas e portas de vidro.',
      'Não saia para ver o estrago nem para tirar foto.',
      'Faltou luz? Use a lanterna do celular. Vela pode causar incêndio.',
      'Espere o vento parar antes de sair. Pode ter árvore e fio caído na rua.',
    ],
  },
  raios: {
    pe: [
      'Entre num prédio ou num carro fechado. Lugar fechado protege do raio.',
      'Não fique embaixo de árvore, poste ou antena. O raio procura o ponto mais alto.',
      'Saia de lugar aberto: campo, praia, morro, laje ou estacionamento.',
      'Saia da água: mar, rio, piscina ou rua alagada.',
      'Sem nenhum abrigo? Agache com os pés juntos e a cabeça baixa. Não deite no chão.',
      'Espere 30 minutos depois do último trovão para sair.',
    ],
    carro: [
      'Fique dentro do carro com os vidros fechados. A lataria do carro protege do raio.',
      'Não encoste nas partes de metal do carro durante a tempestade.',
      'Está de moto ou bicicleta? Pare e entre num prédio. Moto não protege do raio.',
      'Chuva forte demais para ver a rua? Pare num lugar seguro e ligue o pisca-alerta.',
    ],
    transporte: [
      'Fique dentro. Ônibus, trem e metrô fechados protegem do raio.',
      'Ao descer, vá direto para um lugar fechado. Ponto de ônibus aberto não protege.',
      'Não espere embaixo de árvore.',
    ],
    predio: [
      'Fique dentro, longe de janelas.',
      'Evite banho no chuveiro elétrico e telefone com fio durante a tempestade.',
      'Não fique na laje, no terraço ou na quadra aberta.',
      'Espere 30 minutos depois do último trovão para sair.',
    ],
  },
  terra: {
    pe: [
      'Afaste-se logo da encosta, do barranco ou do muro. Vá para um lugar plano e longe da beira.',
      'Fique atento aos sinais: estalos, rachaduras, árvore ou poste entortando e água barrenta descendo.',
      'Não fique para olhar nem para filmar. A terra desce muito rápido.',
      'Avise outras pessoas no caminho e ligue 199 ou 193.',
    ],
    carro: [
      'Não pare embaixo de encosta ou barranco, principalmente durante e depois de chuva forte.',
      'Tem terra, pedra ou árvore na pista? Não tente passar por cima. Volte com cuidado.',
      'Ouviu estalo ou viu pedras rolando? Saia da área rápido, sem parar para ver.',
      'Avise o 193 ou o 199 sobre a pista bloqueada.',
    ],
    transporte: [
      'Siga o que o motorista ou o funcionário mandar.',
      'Se o ônibus parar perto de encosta e mandarem descer, afaste-se da encosta e vá para um lugar plano.',
      'Avise o motorista se vir terra ou pedras caindo.',
    ],
    predio: [
      'O prédio fica perto de encosta e apareceu rachadura, estalo ou porta emperrando? Saia e vá para longe da encosta.',
      'Não volte para buscar coisas.',
      'Ligue 199 para a Defesa Civil avaliar o lugar.',
    ],
  },
};

/** O que dizer ao ligar para o 193 ou 192 quando não se sabe bem onde está. */
export const ROTEIRO_LIGACAO = [
  'O que aconteceu e quantas pessoas precisam de ajuda.',
  'O nome da rua e o número mais perto. Olhe placas de rua, de loja e de ônibus.',
  'Um ponto de referência: loja, posto de gasolina, igreja, escola, praça ou estação.',
  'De que lado da rua você está, ou se está em cima de algo, como o teto do carro.',
  'Não desligue antes de a pessoa do outro lado pedir.',
];
