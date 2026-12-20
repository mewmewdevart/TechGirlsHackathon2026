import type { MembroTipo, RiscoId } from '../lib/types';
import type { GuiaId } from './guias';

export interface TarefaModelo {
  id: string;
  titulo: string;
  detalhe: string;
  /** 1 = fazer primeiro, 3 = pode esperar. Define a ordem da fila. */
  urgencia: 1 | 2 | 3;
  /** Para passos que se repetem: depois desse número de dias, o passo volta. */
  repetirDias?: number;
  /** Marca o passo como feito a partir do que já foi preenchido no plano ou na mochila. */
  concluidaPor?: { plano: 'contatos' | 'encontro' } | { kit: string };
  riscos?: RiscoId[];
  membros?: MembroTipo[];
  areaDeRisco?: boolean;
  /** Aparece também (e vai para o topo) quando a pessoa respondeu "Não sei" sobre a área de risco. */
  seNaoSabeAreaDeRisco?: boolean;
  guia?: GuiaId;
  link?: 'kit' | 'plano' | 'emergencia';
}

export const TAREFAS: TarefaModelo[] = [
  { id: 'alertas-sms', titulo: 'Receber avisos de perigo no celular', detalhe: 'Mande uma mensagem (SMS) com o seu CEP para o número 40199. É de graça.', urgencia: 1 },
  { id: 'contatos', titulo: 'Anotar o telefone de 2 pessoas de confiança', detalhe: 'Uma delas deve morar em outro bairro.', urgencia: 1, concluidaPor: { plano: 'contatos' }, link: 'plano' },
  { id: 'documentos', titulo: 'Guardar os documentos num saco plástico', detalhe: 'RG, cartão do SUS e receitas. Tire foto também.', urgencia: 1, concluidaPor: { kit: 'docs' }, link: 'kit' },
  { id: 'postos', titulo: 'Conhecer o posto de saúde mais perto', detalhe: 'Veja o endereço e como chegar a pé.', urgencia: 1, link: 'emergencia' },

  { id: 'kit-basico', titulo: 'Montar a mochila de emergência', detalhe: 'Água, lanterna, pilhas, rádio, remédios e higiene.', urgencia: 2, link: 'kit' },
  { id: 'ponto-encontro', titulo: 'Combinar 2 lugares de encontro', detalhe: 'Um perto de casa. Outro fora do bairro.', urgencia: 2, concluidaPor: { plano: 'encontro' }, link: 'plano' },
  { id: 'registros', titulo: 'Ensinar a desligar água, luz e gás', detalhe: 'Mostre a todos da casa onde fica o registro da água, a caixa de luz e o botijão.', urgencia: 2 },
  { id: 'revisar', titulo: 'Rever o plano e a mochila a cada 6 meses', detalhe: 'Troque a água, veja se os remédios venceram e treine o caminho de saída.', urgencia: 3, repetirDias: 180, link: 'kit' },
  { id: 'cartao', titulo: 'Imprimir o plano e colar na geladeira', detalhe: 'Assim todos da casa sabem o que fazer.', urgencia: 3, link: 'plano' },
  { id: 'vistoria-aedes', titulo: 'Procurar água parada em casa', detalhe: 'Vaso de planta, calha, pneu, garrafa. Olhe toda semana.', urgencia: 1, repetirDias: 7, riscos: ['dengue'], guia: 'dengue' },

  { id: 'rota-alta', titulo: 'Achar o caminho mais alto para sair', detalhe: 'Faça o caminho com a família antes da chuva.', urgencia: 2, riscos: ['chuva'], guia: 'enchente' },
  { id: 'calhas', titulo: 'Limpar calhas e ralos', detalhe: 'Calha e ralo entupidos fazem a água subir mais rápido.', urgencia: 3, repetirDias: 90, riscos: ['chuva'], guia: 'enchente' },
  { id: 'botas-luvas', titulo: 'Ter botas e luvas de borracha', detalhe: 'Para limpar a casa depois da enchente. A lama passa doença.', urgencia: 3, concluidaPor: { kit: 'botas' }, riscos: ['chuva'], guia: 'enchente' },
  { id: 'arvores', titulo: 'Olhar árvores, telhas e coisas soltas no quintal', detalhe: 'O vento forte joga longe o que está solto.', urgencia: 3, riscos: ['chuva', 'vendaval'], guia: 'tempestade' },
  { id: 'lona', titulo: 'Ter lona e fita para o telhado', detalhe: 'Para cobrir o telhado quebrado depois do vento forte.', urgencia: 3, concluidaPor: { kit: 'lona' }, riscos: ['vendaval'], guia: 'tempestade', link: 'kit' },
  { id: 'comodo-seguro', titulo: 'Escolher o cômodo mais seguro', detalhe: 'O cômodo do meio da casa, sem janela grande.', urgencia: 2, riscos: ['vendaval'], guia: 'tempestade' },
  { id: 'agasalhos', titulo: 'Separar cobertor e agasalho para todos', detalhe: 'Gorro, meia e luva também.', urgencia: 2, concluidaPor: { kit: 'cobertor' }, riscos: ['frio'], guia: 'frio', link: 'kit' },
  { id: 'aquecimento-seguro', titulo: 'Esquentar a casa sem perigo', detalhe: 'Nunca use braseiro ou fogareiro com a casa fechada. A fumaça mata.', urgencia: 2, riscos: ['frio'], guia: 'frio' },
  { id: 'vacina-gripe', titulo: 'Tomar a vacina da gripe', detalhe: 'Pergunte no posto de saúde quem pode tomar.', urgencia: 3, riscos: ['frio'], guia: 'frio', link: 'emergencia' },
  { id: 'reserva-ribeirinha', titulo: 'Guardar água, comida e remédio', detalhe: 'Para algumas semanas. O rio baixo pode deixar a comunidade sem barco.', urgencia: 3, riscos: ['seca'], areaDeRisco: true, link: 'kit' },
  { id: 'aceiro', titulo: 'Limpar o mato seco perto da casa', detalhe: 'Assim o fogo não chega até a casa.', urgencia: 2, riscos: ['fumaca'], guia: 'fumaca' },
  { id: 'risco-encosta', titulo: 'Perguntar se a casa está em área de risco', detalhe: 'Ligue 199. É a Defesa Civil. Pergunte se a sua rua pode alagar ou ter deslizamento.', urgencia: 1, riscos: ['deslizamento'], seNaoSabeAreaDeRisco: true, guia: 'deslizamento' },
  { id: 'sinais-encosta', titulo: 'Ensinar os sinais de deslizamento', detalhe: 'Rachadura nova, porta agarrando, árvore ficando torta, água de barro saindo do chão.', urgencia: 2, riscos: ['deslizamento'], guia: 'deslizamento' },
  { id: 'lugar-fresco', titulo: 'Achar um lugar fresco para ir', detalhe: 'Um lugar fresco e de graça, como biblioteca ou igreja.', urgencia: 2, riscos: ['calor'], guia: 'calor' },
  { id: 'garrafas', titulo: 'Ter uma garrafa de água para cada pessoa', detalhe: 'Leve sempre que sair no calor.', urgencia: 1, concluidaPor: { kit: 'garrafas' }, riscos: ['calor'], guia: 'calor' },
  { id: 'reservatorio', titulo: 'Limpar e tampar a caixa d’água', detalhe: 'Água tampada não cria mosquito.', urgencia: 2, repetirDias: 180, riscos: ['seca', 'dengue'], guia: 'seca' },
  { id: 'carro-pipa', titulo: 'Saber quando passa o caminhão-pipa', detalhe: 'Pergunte na prefeitura ou ao agente de saúde.', urgencia: 3, riscos: ['seca'], guia: 'seca' },
  { id: 'mascaras', titulo: 'Ter máscara PFF2 em casa', detalhe: 'É a máscara mais grossa, da farmácia. Para quem tem asma ou bronquite usar na fumaça.', urgencia: 3, riscos: ['fumaca'], guia: 'fumaca' },

  { id: 'mochila-pronta', titulo: 'Deixar a mochila perto da porta', detalhe: 'Você pode ter poucos minutos para sair.', urgencia: 2, areaDeRisco: true, link: 'kit' },
  { id: 'abrigo', titulo: 'Saber onde fica o abrigo', detalhe: 'E se lá aceitam bichos de estimação.', urgencia: 2, areaDeRisco: true, link: 'emergencia' },

  { id: 'idoso-checagem', titulo: 'Combinar quem cuida dos idosos', detalhe: 'No calor ou na chuva forte, ligue ou visite 2 vezes por dia.', urgencia: 1, membros: ['idoso'] },
  { id: 'lista-remedios', titulo: 'Fazer a lista dos remédios', detalhe: 'Nome e horário. Mostre no posto de saúde.', urgencia: 2, membros: ['idoso', 'cronico'], link: 'plano' },
  { id: 'receitas', titulo: 'Guardar cópia das receitas', detalhe: 'Na mochila e no celular.', urgencia: 2, concluidaPor: { kit: 'receitas' }, membros: ['cronico', 'idoso'], link: 'kit' },
  { id: 'criancas-numeros', titulo: 'Ensinar as crianças a ligar 193, 192 e 199', detalhe: 'E combinar quem busca na escola se algo acontecer.', urgencia: 2, membros: ['crianca'] },
  { id: 'caderneta', titulo: 'Ver a caderneta de vacina das crianças', detalhe: 'Leve ao posto de saúde.', urgencia: 3, membros: ['crianca', 'bebe'] },
  { id: 'bebe-kit', titulo: 'Separar fralda, leite e mamadeira', detalhe: 'Para 3 dias. Lenço umedecido também.', urgencia: 2, membros: ['bebe'], link: 'kit' },
  { id: 'gestante-maternidade', titulo: 'Saber qual maternidade procurar', detalhe: 'Pergunte no posto onde faz o pré-natal.', urgencia: 1, membros: ['gestante'], link: 'emergencia' },
  { id: 'pcd-plano', titulo: 'Combinar quem ajuda a pessoa que anda com dificuldade', detalhe: 'E por onde ela vai sair de casa.', urgencia: 2, membros: ['pcd'], link: 'plano' },
  { id: 'pet', titulo: 'Preparar caixa, coleira e ração do bicho', detalhe: 'Nem todo abrigo aceita bichos.', urgencia: 3, membros: ['pet'], link: 'kit' },
];
