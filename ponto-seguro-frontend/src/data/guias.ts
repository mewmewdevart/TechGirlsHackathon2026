import type { RiscoId } from '../lib/types';

export type GuiaId =
  | 'enchente'
  | 'tempestade'
  | 'vendaval'
  | 'deslizamento'
  | 'calor'
  | 'frio'
  | 'seca'
  | 'fumaca'
  | 'dengue'
  | 'sem-energia'
  | 'afogamento'
  | 'produtos-perigosos';

export interface Guia {
  id: GuiaId;
  titulo: string;
  resumo: string;
  riscos: RiscoId[];
  alerta: string[];
  antes: string[];
  durante: string[];
  depois: string[];
  saude: string[];
  sinais: string[];
  ligar: string[];
  fontes: string[];
}

export const REVISADO_EM = 'dez/2026';

const FONTE_DEFESA = 'Defesa Civil Nacional (MIDR): orientações gerais de prevenção';
const FONTE_SP = 'Defesa Civil do Estado de São Paulo, SP Sempre Alerta: orientações à população';
const FONTE_MS = 'Ministério da Saúde: orientações gerais à população';

export const GUIAS: Guia[] = [
  {
    id: 'enchente',
    titulo: 'Inundações',
    resumo: 'Quando chove muito e a água enche a rua, o rio ou o córrego.',
    riscos: ['chuva'],
    alerta: [
      'A água sobe muito rápido. Não espere ela entrar em casa.',
      'Água que corre é muito forte. Um palmo de água derruba uma pessoa.',
      'Dois palmos de água levam um carro.',
    ],
    antes: [
      'Combine com a família um lugar alto para ir.',
      'Guarde os documentos num saco plástico fechado. RG, cartão do SUS e receitas.',
      'Viu a água subindo? Suba os móveis, a comida e os aparelhos.',
      'Antes de sair de casa: feche o gás e a água, tire tudo da tomada e feche portas e janelas.',
      'Leve os bichos de estimação com você.',
    ],
    durante: [
      'Vá para um lugar alto. Pode ser o andar de cima ou uma rua mais alta.',
      'Não passe por rua alagada. Nem a pé, nem de carro, nem de moto.',
      'Não encoste na água da enchente. Ela pode passar doença.',
      'Está num lugar seguro, como a escola ou o trabalho? Fique lá. Avise a família que está bem.',
    ],
    depois: [
      'Só volte para casa quando a água baixar. Espere a Defesa Civil dizer que pode.',
      'Antes de entrar, olhe as paredes. Rachadura ou parede estufada é perigo: não entre.',
      'Limpe a casa de bota e luva de borracha. Cobra, escorpião e aranha podem estar escondidos.',
      'Jogue fora comida, bebida e remédio que molharam.',
      'Não ligue aparelho que molhou.',
      'Lave a caixa d’água antes de usar a água.',
    ],
    saude: [
      'Febre, dor no corpo e dor na batata da perna até 30 dias depois da enchente podem ser leptospirose. Vá ao posto de saúde e conte que pisou na água da enchente.',
      'Diarreia ou vômito: beba bastante líquido e peça soro de reidratação no posto ou na farmácia. Bebê, idoso ou quem não melhora deve ir ao posto.',
      'Machucado que encostou na água suja: lave com água limpa e sabão. Pergunte no posto se a vacina contra tétano está em dia.',
      'Comida e remédio que encostaram na água da enchente vão para o lixo.',
      'Para beber e cozinhar, use água fervida ou tratada. O posto de saúde dá de graça um líquido para limpar a água (hipoclorito): siga o que está escrito no frasco.',
      'Medo, choro, falta de sono e tristeza depois do susto são comuns. Converse com alguém de confiança. Se não passar, procure o posto de saúde ou ligue 188 (CVV, de graça).',
    ],
    sinais: [
      'Febre, dor no corpo (mais na batata da perna) ou olho amarelo, até 1 mês depois da enchente: vá ao posto de saúde ou à UPA. Conte que pisou na água da enchente. Pode ser a doença da urina do rato (leptospirose).',
      'Pessoa presa na água, levada pela água ou sumida.',
      'Fio de luz caído perto da água.',
    ],
    ligar: ['193', '199', '192'],
    fontes: [FONTE_SP, FONTE_DEFESA, `${FONTE_MS} (leptospirose)`],
  },
  {
    id: 'tempestade',
    titulo: 'Tempestades, raios e granizo',
    resumo: 'Chuva forte com vento e trovão. Às vezes cai gelo do céu (granizo).',
    riscos: ['chuva', 'vendaval'],
    alerta: [
      'Ouviu trovão? O raio pode cair perto de você.',
      'Depois da tempestade pode ter árvore caída, rua alagada, falta de luz e telhado quebrado.',
    ],
    antes: [
      'Olhe a previsão do tempo. Em dia de tempestade, deixe para sair outro dia.',
      'Arrume telhas soltas e a madeira do telhado.',
      'Vai cair granizo? Deixe o carro ou a moto num lugar coberto.',
      'Deixe lanterna, pilha e celular carregado perto de você.',
    ],
    durante: [
      'Fique dentro de casa ou dentro do carro fechado.',
      'Fique longe da janela e da tomada.',
      'Está na rua, na praia ou no campo de futebol? Saia de lá e procure abrigo.',
      'Não fique embaixo de árvore, poste ou antena.',
      'Tire os aparelhos da tomada.',
      'Não solte pipa.',
      'O telhado começou a rachar? Saia do cômodo na hora.',
    ],
    depois: [
      'Fique onde está até o caminho ficar seguro.',
      'Não passe por rua com água ou com gelo.',
      'Não encoste em fio caído. Ligue para a companhia de luz ou para os Bombeiros (193).',
      'O telhado foi arrancado? Peça lona para a Defesa Civil (199).',
    ],
    saude: [
      'Quem levou choque ou foi atingido por raio precisa de médico, mesmo parecendo bem. Ligue 192.',
      'Machucado com prego, telha ou vidro: lave com água e sabão e pergunte no posto se a vacina contra tétano está em dia.',
      'Medo, choro, falta de sono e tristeza depois do susto são comuns. Converse com alguém de confiança. Se não passar, procure o posto de saúde ou ligue 188 (CVV, de graça).',
    ],
    sinais: [
      'Pessoa atingida por raio: ligue 192 na hora. Pode tocar nela, não dá choque.',
      'Telhado, parede ou árvore caiu em cima da casa.',
      'Pessoa machucada com sangue que não para.',
    ],
    ligar: ['192', '193', '199'],
    fontes: [FONTE_SP, FONTE_DEFESA],
  },
  {
    id: 'vendaval',
    titulo: 'Vendaval',
    resumo: 'Vento muito forte. Quase sempre vem junto com tempestade.',
    riscos: ['vendaval'],
    alerta: [
      'O vento forte derruba árvore e fio de luz.',
      'Ele pode arrancar o telhado e deixar o bairro sem luz e sem telefone.',
    ],
    antes: [
      'Arrume a madeira e as telhas do telhado.',
      'Corte os galhos grandes perto da casa.',
      'Recolha do quintal e da laje o que pode voar. Vasos, telhas, lonas e cadeiras.',
      'Vai ter vento forte? Tire os aparelhos da tomada e feche o gás.',
    ],
    durante: [
      'Fique dentro de casa, num cômodo sem janela grande.',
      'Fique longe de vidro.',
      'Está na rua? Fique longe de árvore, poste e placa grande.',
    ],
    depois: [
      'Não mexa em fio caído. Ligue para a Defesa Civil (199) ou os Bombeiros (193).',
      'Tome cuidado ao subir no telhado. Se puder, chame alguém que sabe consertar.',
      'Veja se os vizinhos precisam de ajuda.',
    ],
    saude: [
      'Machucado com telha, madeira ou vidro: lave com água e sabão e pergunte no posto se a vacina contra tétano está em dia.',
      'Dor forte, inchaço ou osso fora do lugar: não tente arrumar. Procure a UPA ou ligue 192.',
      'Medo, choro, falta de sono e tristeza depois do susto são comuns. Converse com alguém de confiança. Se não passar, procure o posto de saúde ou ligue 188 (CVV, de graça).',
    ],
    sinais: [
      'Telhado, parede ou árvore caiu em cima da casa.',
      'Pessoa machucada com sangue que não para.',
    ],
    ligar: ['193', '199', '192'],
    fontes: [FONTE_SP, FONTE_DEFESA],
  },
  {
    id: 'deslizamento',
    titulo: 'Deslizamentos',
    resumo: 'Quando a terra do morro desce. Pode derrubar casas. Acontece mais na época de chuva.',
    riscos: ['deslizamento', 'chuva'],
    alerta: [
      'Porta ou janela começou a agarrar de repente.',
      'Apareceu rachadura nova na parede, ou a velha ficou maior.',
      'Muro, poste ou árvore está ficando torto.',
      'Saiu água de barro do chão, no pé do morro.',
      'Barulho de estalo na casa ou de árvore quebrando.',
    ],
    antes: [
      'Ligue 199 e pergunte se a sua casa está em área de risco.',
      'Não corte o barranco e não construa perto dele.',
      'Plante grama no barranco. Não plante bananeira nem mangueira: elas puxam muita água.',
      'Não jogue lixo nem água suja no morro. A terra fica pesada e desce.',
    ],
    durante: [
      'Viu algum sinal do “Fique alerta”? Saia de casa na hora.',
      'A Defesa Civil mandou sair? Saia. Não espere.',
      'Choveu forte de noite? Fique acordado. Muita gente morre dormindo.',
      'Não passe por rua com lama descendo.',
      'Ligue para a Defesa Civil: 199.',
    ],
    depois: [
      'Não volte para buscar suas coisas. A terra pode descer de novo.',
      'Só volte quando a Defesa Civil olhar a casa e liberar.',
    ],
    saude: [
      'Quem ficou preso ou soterrado precisa de médico, mesmo sem machucado aparente. Ligue 192.',
      'Tosse ou falta de ar por causa da poeira: saia do local e procure o posto de saúde.',
      'Machucado sujo de terra: lave com água e sabão e pergunte no posto se a vacina contra tétano está em dia.',
      'Medo, choro, falta de sono e tristeza depois do susto são comuns. Converse com alguém de confiança. Se não passar, procure o posto de saúde ou ligue 188 (CVV, de graça).',
    ],
    sinais: [
      'Estalo na casa, terra descendo ou muro estufando: saia e ligue 199.',
      'Pessoa embaixo da terra: ligue 193. Não cave sozinho, a terra pode descer de novo.',
    ],
    ligar: ['193', '199'],
    fontes: [FONTE_SP, FONTE_DEFESA],
  },
  {
    id: 'calor',
    titulo: 'Calor extremo',
    resumo: 'Muitos dias seguidos de calor muito forte. O corpo perde água rápido.',
    riscos: ['calor'],
    alerta: [
      'Idosos, bebês, crianças e grávidas passam mal mais rápido no calor.',
      'Quem tem pressão alta, diabetes ou problema no coração também.',
      'Mesmo sem fome, não fique muito tempo sem comer.',
    ],
    antes: [
      'Ache um lugar fresco perto de casa. Pode ser biblioteca, igreja ou posto de saúde.',
      'Combine quem vai visitar os idosos que moram sozinhos. Duas vezes por dia.',
      'Pergunte no posto de saúde se algum remédio da família pede cuidado no calor. Não mude a dose sozinho.',
    ],
    durante: [
      'Beba água o dia todo, mesmo sem sede.',
      'Não troque água por cerveja ou outra bebida com álcool.',
      'Coma pouco e muitas vezes. Fruta e comida leve.',
      'Fique fora do sol das 11h às 17h.',
      'Use chapéu, roupa leve e protetor solar.',
      'Nunca deixe criança, idoso ou bicho dentro do carro fechado.',
    ],
    depois: [
      'Continue de olho nos idosos e nas crianças. O mal-estar pode vir depois.',
    ],
    saude: [
      'Tontura, dor de cabeça, enjoo ou pele muito quente: leve a pessoa para a sombra, dê água aos poucos e molhe o corpo. Se ficar confusa ou desmaiar, ligue 192.',
      'Quem toma remédio todo dia, principalmente de pressão e coração, deve perguntar no posto se precisa de algum cuidado no calor. Não mude a dose sozinho.',
      'Bebê, idoso e gestante sentem sede menos ou mais tarde: ofereça água várias vezes ao dia.',
    ],
    sinais: [
      'Pessoa confusa, falando enrolado, desmaiada ou se debatendo: ligue 192. Leve para a sombra e molhe o corpo com água enquanto espera.',
      'Pele muito quente e seca, sem suor, com febre alta.',
      'Bebê com a moleira funda, muito mole ou sem fazer xixi.',
    ],
    ligar: ['192'],
    fontes: [FONTE_SP, `${FONTE_MS} (calor extremo)`],
  },
  {
    id: 'frio',
    titulo: 'Baixas temperaturas',
    resumo: 'Quando faz muito frio. Gripe e pneumonia aumentam.',
    riscos: ['frio'],
    alerta: [
      'Crianças e idosos ficam doentes mais fácil no frio. Deixe os dois bem agasalhados.',
      'Lugar fechado e cheio de gente passa gripe. Lave as mãos muitas vezes.',
    ],
    antes: [
      'Lave e seque cobertores e blusas que ficaram guardados.',
      'Leve ao posto de saúde quem pode tomar a vacina da gripe.',
      'Combine quem vai visitar os idosos que moram sozinhos.',
      'Arrume um canto quentinho para os bichos de estimação.',
    ],
    durante: [
      'Vista várias blusas. Use gorro, meia e luva.',
      'Beba água, mesmo com pouca sede.',
      'Nunca esquente a casa com churrasqueira, braseiro ou lata com fogo. A fumaça mata e não tem cheiro.',
      'Aquecedor só com uma janela um pouco aberta.',
      'Deixe as crianças longe do fogão e das panelas quentes.',
      'Viu alguém na rua passando frio? Ligue para a Defesa Civil (199) ou para a prefeitura.',
    ],
    depois: [
      'Fique de olho em tosse, febre e falta de ar em bebês e idosos.',
    ],
    saude: [
      'Tremedeira forte, fala enrolada, sono e confusão podem ser hipotermia. Aqueça a pessoa com cobertor e roupa seca e ligue 192.',
      'Tosse com febre ou falta de ar em criança ou idoso: procure o posto de saúde.',
      'Mantenha a vacina da gripe em dia. Ela é de graça no posto de saúde.',
    ],
    sinais: [
      'Pessoa gelada, pálida, falando enrolado ou com muito sono: o corpo esfriou demais. Ligue 192 e cubra a pessoa com cobertor.',
      'Dor de cabeça, tontura e enjoo com aquecedor a gás ou braseiro ligado: saiam todos de casa e liguem 192.',
      'Bebê ou idoso com falta de ar ou com a boca roxa.',
    ],
    ligar: ['192', '193'],
    fontes: [FONTE_SP, `${FONTE_MS} (frio e doenças respiratórias)`],
  },
  {
    id: 'seca',
    titulo: 'Estiagem',
    resumo: 'Muito tempo sem chuva. O ar fica seco e a água pode faltar.',
    riscos: ['seca'],
    alerta: [
      'A água da torneira pode faltar ou ter rodízio.',
      'A luz também pode faltar.',
      'Mato seco pega fogo fácil.',
    ],
    antes: [
      'Economize água. Conserte vazamento e use a água da máquina para lavar o chão.',
      'Deixe a caixa d’água limpa e tampada.',
      'Anote onde passa o caminhão-pipa e o telefone da empresa de água.',
    ],
    durante: [
      'Beba água o dia todo.',
      'Pingue soro fisiológico no nariz e nos olhos.',
      'Deixe uma toalha molhada ou uma bacia de água no quarto.',
      'Não faça exercício quando o ar estiver muito seco.',
      'Beba e cozinhe só com água tratada ou fervida.',
      'Guarde água sempre tampada. Balde aberto cria mosquito da dengue.',
      'Não queime lixo nem mato.',
    ],
    depois: [
      'Continue economizando água. A seca volta todo ano.',
      'Lave a caixa d’água quando a água voltar.',
    ],
    saude: [
      'Diarreia pode vir de água suja. Beba água fervida ou tratada e peça soro de reidratação no posto.',
      'Nariz sangrando, olhos e garganta secos com o ar seco: soro fisiológico ajuda. Se não passar, procure o posto.',
      'Água guardada sempre tampada, para não virar criadouro do mosquito da dengue.',
    ],
    sinais: [
      'Diarreia com sangue ou vômito que não para: vá ao posto de saúde ou à UPA.',
      'Boca seca, pouco xixi e tontura: o corpo está sem água. Procure o posto de saúde.',
      'Criança ou idoso muito mole e sem conseguir beber.',
    ],
    ligar: ['192'],
    fontes: [FONTE_SP, `${FONTE_MS} (água para consumo humano)`],
  },
  {
    id: 'fumaca',
    titulo: 'Incêndios florestais',
    resumo: 'Fogo no mato que se espalha e deixa o ar cheio de fumaça.',
    riscos: ['fumaca', 'seca'],
    alerta: [
      'A fumaça faz mal ao pulmão e ao coração, mesmo longe do fogo.',
      'Quase todo incêndio começa por causa de gente: lixo queimado, bituca de cigarro ou balão.',
      'Soltar balão é crime.',
    ],
    antes: [
      'Tire o mato seco, as folhas e o lixo de perto da casa.',
      'Não queime lixo. Leve para a coleta.',
      'Quem tem asma, bronquite ou problema no coração: tenha máscara PFF2 em casa. É a máscara mais grossa, vendida na farmácia.',
    ],
    durante: [
      'Viu fumaça ou fogo no mato? Ligue 193 na hora.',
      'Não tente apagar fogo grande sozinho.',
      'O fogo chegou perto? Saia de casa pelo lado contrário ao vento. Leve a mochila.',
      'Muita fumaça? Fique em casa com porta e janela fechadas.',
      'Limpe a casa com pano molhado, não com vassoura.',
    ],
    depois: [
      'Só chegue perto do lugar queimado quando os Bombeiros deixarem. O fogo pode voltar.',
      'Abra a casa quando o ar melhorar.',
    ],
    saude: [
      'Falta de ar, chiado no peito ou tosse que não passa: procure o posto de saúde.',
      'Quem tem asma ou bronquite deve ter a bombinha sempre por perto e seguir o que o médico passou.',
      'Lábios roxos ou muito cansaço para respirar: ligue 192 na hora.',
    ],
    sinais: [
      'Falta de ar, chiado no peito ou boca roxa: ligue 192.',
      'Crise de asma que não passa com a bombinha.',
    ],
    ligar: ['193', '192'],
    fontes: [FONTE_SP, `${FONTE_MS} (qualidade do ar)`],
  },
  {
    id: 'dengue',
    titulo: 'Dengue',
    resumo: 'Doença passada pelo mosquito que nasce em água parada. Ele também passa zika e chikungunya.',
    riscos: ['dengue'],
    alerta: [
      'Depois de chuva e calor, aparecem mais casos.',
      'O ovo do mosquito fica vivo meses no seco. Quando molha, ele nasce.',
    ],
    antes: [
      'Uma vez por semana, olhe o quintal. Prato de planta, pneu, calha e garrafa.',
      'Tampe a caixa d’água, os tambores e os baldes.',
      'Pergunte no posto de saúde se alguém da casa pode tomar a vacina da dengue.',
    ],
    durante: [
      'Teve febre? Vá ao posto de saúde e beba muito líquido.',
      'Não tome remédio por conta própria. Alguns, como AAS (aspirina), ibuprofeno e diclofenaco, fazem mal na dengue.',
    ],
    depois: [
      'Continue olhando o quintal toda semana.',
    ],
    saude: [
      'Febre com dor atrás dos olhos, dor no corpo ou manchas na pele: procure o posto de saúde e beba muita água.',
      'Não tome remédio por conta própria. Remédio com AAS ou anti-inflamatório pode piorar a dengue.',
      'Dor forte na barriga, vômito que não para, sangramento ou muito sono: vá para a UPA na hora.',
    ],
    sinais: [
      'Dor forte na barriga que não passa, vômito sem parar, sangue no nariz ou na gengiva, tontura ao levantar ou muito sono: vá à UPA ou ao hospital na hora.',
      'Esses sinais costumam vir quando a febre está indo embora. Fique de olho nesses dias.',
    ],
    ligar: ['192', '136'],
    fontes: [`${FONTE_MS} (arboviroses)`],
  },
  {
    id: 'sem-energia',
    titulo: 'Queda de energia',
    resumo: 'A luz acaba sem aviso. Se demorar, pode faltar água e telefone.',
    riscos: ['chuva', 'vendaval', 'frio', 'calor'],
    alerta: [
      'Sem luz, a bomba d’água e o celular podem parar.',
      'Remédio de geladeira e aparelho de saúde que usa tomada precisam de um plano.',
    ],
    antes: [
      'Deixe lanterna, pilha e carregador portátil sempre carregados.',
      'Alguém usa aparelho de saúde na tomada, como oxigênio? Combine um plano no posto de saúde. Avise a companhia de luz.',
      'Tenha água e comida que não estraga para alguns dias.',
      'Tenha um rádio de pilha para ouvir as notícias.',
    ],
    durante: [
      'Tire os aparelhos da tomada. Quando a luz volta, ela pode queimar tudo.',
      'Abra a geladeira o menos possível.',
      'Use lanterna, não vela.',
      'Não use gerador, fogareiro ou churrasqueira dentro de casa. A fumaça mata e não tem cheiro.',
    ],
    depois: [
      'Jogue fora a comida que esquentou, descongelou ou ficou com cheiro ou cor estranha.',
      'Pergunte na farmácia do posto se o remédio de geladeira ainda pode ser usado.',
    ],
    saude: [
      'Comida da geladeira com cheiro, cor ou gosto estranho vai para o lixo.',
      'Remédio que fica na geladeira, como a insulina: pergunte no posto como guardar sem energia.',
      'Quem usa aparelho de saúde na tomada deve combinar antes com a equipe de saúde o que fazer quando a luz cair.',
    ],
    sinais: [
      'Várias pessoas da casa com dor de cabeça, tontura e enjoo ao mesmo tempo, com algo queimando dentro de casa: saiam todos e liguem 192.',
      'Pessoa que precisa de aparelho na tomada e ficou sem ele.',
    ],
    ligar: ['192', '193'],
    fontes: [FONTE_SP, FONTE_DEFESA],
  },
  {
    id: 'afogamento',
    titulo: 'Afogamento',
    resumo: 'Pode acontecer no rio, no mar, na piscina e até no balde ou na bacia de casa.',
    riscos: ['chuva', 'calor'],
    alerta: [
      'Bebê se afoga em pouca água. Nunca deixe sozinho no banho.',
      'Bebida com álcool e nadar sozinho ou de noite aumentam o perigo.',
      'Na enchente, a água leva até quem sabe nadar.',
    ],
    antes: [
      'Fique sempre perto das crianças na água.',
      'Na praia, no rio ou na represa, pergunte onde é seguro entrar.',
      'No barco, use colete salva-vidas.',
      'Tampe balde, tanque e caixa d’água.',
    ],
    durante: [
      'A água está te puxando? Não nade contra ela. Nade de lado ou boie e grite por ajuda.',
      'Viu alguém se afogando? Ligue 193. Jogue algo que boie, como uma garrafa PET vazia.',
      'Não entre na água para salvar se for perigoso para você.',
      'Quando o socorro chegar, faça o que ele pedir.',
    ],
    depois: [
      'Quem engoliu muita água deve ir à UPA, mesmo parecendo bem.',
    ],
    saude: [
      'Quem engoliu água e foi socorrido deve ir ao médico, mesmo parecendo bem. A falta de ar pode aparecer horas depois.',
      'Medo, choro, falta de sono e tristeza depois do susto são comuns. Converse com alguém de confiança. Se não passar, procure o posto de saúde ou ligue 188 (CVV, de graça).',
    ],
    sinais: [
      'Pessoa tirada da água sem respirar ou sem acordar: ligue 192 ou 193 na hora.',
      'Tosse que não passa, falta de ar ou muito sono depois de engolir água.',
    ],
    ligar: ['193', '192'],
    fontes: [FONTE_SP],
  },
  {
    id: 'produtos-perigosos',
    titulo: 'Produtos perigosos',
    resumo: 'Veneno, produto de limpeza, gás ou outro produto químico que pode fazer mal.',
    riscos: [],
    alerta: [
      'Criança pode beber produto de limpeza num segundo.',
      'Bicho ou passarinho morto sem motivo pode ser sinal de vazamento.',
      'Falta de ar, olho ardendo, tontura e enjoo podem ser sinal de envenenamento.',
    ],
    antes: [
      'Guarde produto de limpeza, veneno e remédio no alto. Longe de criança e de bicho.',
      'Não guarde gasolina, ácido ou veneno de planta em casa.',
      'Troque a mangueira do gás de cozinha no prazo.',
    ],
    durante: [
      'Saia do lugar na hora. Ande contra o vento.',
      'Não toque nem pise no produto.',
      'Deixe os bichos longe.',
      'Mandaram ficar em casa? Feche portas e janelas e desligue o ventilador.',
      'Está num lugar seguro, como a escola ou o trabalho? Fique lá e avise a família.',
    ],
    depois: [
      'Encostou no produto? Vá ao posto de saúde ou à UPA logo.',
      'Só volte ao lugar quando as autoridades liberarem.',
    ],
    saude: [
      'Pele ou olho que encostou no produto: lave com muita água corrente por 15 minutos e procure atendimento.',
      'Tontura, enjoo, dor de cabeça ou falta de ar depois do cheiro: saia do local e ligue 192.',
      'Dúvida sobre intoxicação: ligue 0800 722 6001 (Disque-Intoxicação, de graça).',
    ],
    sinais: [
      'Criança bebeu ou comeu produto de limpeza ou veneno: ligue 192. Não faça ela vomitar.',
      'Falta de ar, desmaio ou corpo se debatendo depois de cheirar ou tocar um produto.',
    ],
    ligar: ['192', '193', '199'],
    fontes: [FONTE_SP],
  },
];

export function guiaPorId(id: string): Guia | undefined {
  return GUIAS.find((g) => g.id === id);
}

export const NUMEROS_EMERGENCIA = [
  { numero: '192', nome: 'SAMU', descricao: 'Ambulância: desmaio, falta de ar, acidente' },
  { numero: '193', nome: 'Bombeiros', descricao: 'Resgate, incêndio, enchente, deslizamento' },
  { numero: '199', nome: 'Defesa Civil', descricao: 'Casa rachando, terra descendo, rua alagando' },
  { numero: '190', nome: 'Polícia Militar', descricao: 'Briga, roubo ou violência' },
] as const;

export const NUMEROS_INFORMACAO = [
  { numero: '136', nome: 'Disque Saúde', descricao: 'Tira dúvidas sobre saúde e o SUS. Não é para emergência.' },
  { numero: '40199', nome: 'SMS Defesa Civil', descricao: 'Mande seu CEP por mensagem (SMS) e receba avisos de perigo no celular. É de graça.' },
] as const;
