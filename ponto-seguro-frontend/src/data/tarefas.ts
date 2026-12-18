import type { MembroTipo, RiscoId } from '../lib/types';
import type { GuiaId } from './guias';

export interface TarefaModelo {
  id: string;
  titulo: string;
  detalhe: string;
  prazoDias: number;
  riscos?: RiscoId[];
  membros?: MembroTipo[];
  areaDeRisco?: boolean;
  guia?: GuiaId;
  link?: 'kit' | 'plano' | 'emergencia';
}

export const TAREFAS: TarefaModelo[] = [
  { id: 'alertas-sms', titulo: 'Receber avisos de perigo no celular', detalhe: 'Mande uma mensagem (SMS) com o seu CEP para o número 40199. É de graça.', prazoDias: 2 },
  { id: 'contatos', titulo: 'Anotar o telefone de 2 pessoas de confiança', detalhe: 'Uma delas deve morar em outro bairro.', prazoDias: 3, link: 'plano' },
  { id: 'documentos', titulo: 'Guardar os documentos num saco plástico', detalhe: 'RG, cartão do SUS e receitas. Tire foto também.', prazoDias: 5, link: 'kit' },
  { id: 'postos', titulo: 'Conhecer o posto de saúde mais perto', detalhe: 'Veja o endereço e como chegar a pé.', prazoDias: 7, link: 'emergencia' },

  { id: 'kit-basico', titulo: 'Montar a mochila de emergência', detalhe: 'Água, lanterna, pilhas, rádio, remédios e higiene.', prazoDias: 14, link: 'kit' },
  { id: 'ponto-encontro', titulo: 'Combinar 2 lugares de encontro', detalhe: 'Um perto de casa. Outro fora do bairro.', prazoDias: 14, link: 'plano' },
  { id: 'registros', titulo: 'Ensinar a desligar água, luz e gás', detalhe: 'Mostre a todos da casa onde fica o registro da água, a caixa de luz e o botijão.', prazoDias: 14 },
  { id: 'revisar', titulo: 'Rever o plano e a mochila a cada 6 meses', detalhe: 'Troque a água, veja se os remédios venceram e treine o caminho de saída.', prazoDias: 30, link: 'kit' },
  { id: 'cartao', titulo: 'Imprimir o plano e colar na geladeira', detalhe: 'Assim todos da casa sabem o que fazer.', prazoDias: 21, link: 'plano' },
  { id: 'vistoria-aedes', titulo: 'Procurar água parada em casa', detalhe: 'Vaso de planta, calha, pneu, garrafa. Olhe toda semana.', prazoDias: 7, riscos: ['dengue'], guia: 'dengue' },

  { id: 'rota-alta', titulo: 'Achar o caminho mais alto para sair', detalhe: 'Faça o caminho com a família antes da chuva.', prazoDias: 10, riscos: ['chuva'], guia: 'enchente' },
  { id: 'calhas', titulo: 'Limpar calhas e ralos', detalhe: 'Calha e ralo entupidos fazem a água subir mais rápido.', prazoDias: 21, riscos: ['chuva'], guia: 'enchente' },
  { id: 'botas-luvas', titulo: 'Ter botas e luvas de borracha', detalhe: 'Para limpar a casa depois da enchente. A lama passa doença.', prazoDias: 30, riscos: ['chuva'], guia: 'enchente' },
  { id: 'arvores', titulo: 'Olhar árvores, telhas e coisas soltas no quintal', detalhe: 'O vento forte joga longe o que está solto.', prazoDias: 21, riscos: ['chuva', 'vendaval'], guia: 'tempestade' },
  { id: 'lona', titulo: 'Ter lona e fita para o telhado', detalhe: 'Para cobrir o telhado quebrado depois do vento forte.', prazoDias: 30, riscos: ['vendaval'], guia: 'tempestade', link: 'kit' },
  { id: 'comodo-seguro', titulo: 'Escolher o cômodo mais seguro', detalhe: 'O cômodo do meio da casa, sem janela grande.', prazoDias: 10, riscos: ['vendaval'], guia: 'tempestade' },
  { id: 'agasalhos', titulo: 'Separar cobertor e agasalho para todos', detalhe: 'Gorro, meia e luva também.', prazoDias: 14, riscos: ['frio'], guia: 'frio', link: 'kit' },
  { id: 'aquecimento-seguro', titulo: 'Esquentar a casa sem perigo', detalhe: 'Nunca use braseiro ou fogareiro com a casa fechada. A fumaça mata.', prazoDias: 10, riscos: ['frio'], guia: 'frio' },
  { id: 'vacina-gripe', titulo: 'Tomar a vacina da gripe', detalhe: 'Pergunte no posto de saúde quem pode tomar.', prazoDias: 21, riscos: ['frio'], guia: 'frio', link: 'emergencia' },
  { id: 'reserva-ribeirinha', titulo: 'Guardar água, comida e remédio', detalhe: 'Para algumas semanas. O rio baixo pode deixar a comunidade sem barco.', prazoDias: 21, riscos: ['seca'], areaDeRisco: true, link: 'kit' },
  { id: 'aceiro', titulo: 'Limpar o mato seco perto da casa', detalhe: 'Assim o fogo não chega até a casa.', prazoDias: 14, riscos: ['fumaca'], guia: 'fumaca' },
  { id: 'risco-encosta', titulo: 'Perguntar se a casa está em área de risco', detalhe: 'Ligue 199. É a Defesa Civil.', prazoDias: 7, riscos: ['deslizamento'], guia: 'deslizamento' },
  { id: 'sinais-encosta', titulo: 'Ensinar os sinais de deslizamento', detalhe: 'Rachadura nova, porta agarrando, árvore ficando torta, água de barro saindo do chão.', prazoDias: 14, riscos: ['deslizamento'], guia: 'deslizamento' },
  { id: 'lugar-fresco', titulo: 'Achar um lugar fresco para ir', detalhe: 'Um lugar fresco e de graça, como biblioteca ou igreja.', prazoDias: 10, riscos: ['calor'], guia: 'calor' },
  { id: 'garrafas', titulo: 'Ter uma garrafa de água para cada pessoa', detalhe: 'Leve sempre que sair no calor.', prazoDias: 7, riscos: ['calor'], guia: 'calor' },
  { id: 'reservatorio', titulo: 'Limpar e tampar a caixa d’água', detalhe: 'Água tampada não cria mosquito.', prazoDias: 14, riscos: ['seca', 'dengue'], guia: 'seca' },
  { id: 'carro-pipa', titulo: 'Saber quando passa o caminhão-pipa', detalhe: 'Pergunte na prefeitura ou ao agente de saúde.', prazoDias: 21, riscos: ['seca'], guia: 'seca' },
  { id: 'mascaras', titulo: 'Ter máscara PFF2 em casa', detalhe: 'É a máscara mais grossa, da farmácia. Para quem tem asma ou bronquite usar na fumaça.', prazoDias: 21, riscos: ['fumaca'], guia: 'fumaca' },

  { id: 'mochila-pronta', titulo: 'Deixar a mochila perto da porta', detalhe: 'Você pode ter poucos minutos para sair.', prazoDias: 10, areaDeRisco: true, link: 'kit' },
  { id: 'abrigo', titulo: 'Saber onde fica o abrigo', detalhe: 'E se lá aceitam bichos de estimação.', prazoDias: 10, areaDeRisco: true, link: 'emergencia' },

  { id: 'idoso-checagem', titulo: 'Combinar quem cuida dos idosos', detalhe: 'No calor ou na chuva forte, ligue ou visite 2 vezes por dia.', prazoDias: 7, membros: ['idoso'] },
  { id: 'lista-remedios', titulo: 'Fazer a lista dos remédios', detalhe: 'Nome e horário. Mostre no posto de saúde.', prazoDias: 10, membros: ['idoso', 'cronico'], link: 'plano' },
  { id: 'receitas', titulo: 'Guardar cópia das receitas', detalhe: 'Na mochila e no celular.', prazoDias: 14, membros: ['cronico', 'idoso'], link: 'kit' },
  { id: 'criancas-numeros', titulo: 'Ensinar as crianças a ligar 193, 192 e 199', detalhe: 'E combinar quem busca na escola se algo acontecer.', prazoDias: 14, membros: ['crianca'] },
  { id: 'caderneta', titulo: 'Ver a caderneta de vacina das crianças', detalhe: 'Leve ao posto de saúde.', prazoDias: 21, membros: ['crianca', 'bebe'] },
  { id: 'bebe-kit', titulo: 'Separar fralda, leite e mamadeira', detalhe: 'Para 3 dias. Lenço umedecido também.', prazoDias: 14, membros: ['bebe'], link: 'kit' },
  { id: 'gestante-maternidade', titulo: 'Saber qual maternidade procurar', detalhe: 'Pergunte no posto onde faz o pré-natal.', prazoDias: 7, membros: ['gestante'], link: 'emergencia' },
  { id: 'pcd-plano', titulo: 'Combinar quem ajuda a pessoa que anda com dificuldade', detalhe: 'E por onde ela vai sair de casa.', prazoDias: 10, membros: ['pcd'], link: 'plano' },
  { id: 'pet', titulo: 'Preparar caixa, coleira e ração do bicho', detalhe: 'Nem todo abrigo aceita bichos.', prazoDias: 21, membros: ['pet'], link: 'kit' },
];
