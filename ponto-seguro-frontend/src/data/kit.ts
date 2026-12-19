import type { MembroTipo, RiscoId } from '../lib/types';

export type CategoriaKit = 'Água e comida' | 'Luz e comunicação' | 'Saúde e higiene' | 'Documentos' | 'Proteção' | 'Cuidados especiais';

export interface ContextoKit {
  pessoas: number;
  membros: Partial<Record<MembroTipo, number>>;
}

export interface ItemKitModelo {
  id: string;
  nome: string;
  categoria: CategoriaKit;
  quantidade?: (c: ContextoKit) => string;
  dica?: string;
  riscos?: RiscoId[];
  membros?: MembroTipo[];
  gratis?: boolean;
}

export const LITROS_POR_PESSOA_DIA = 4;
export const DIAS_DE_AUTONOMIA = 3;

export const ITENS_KIT: ItemKitModelo[] = [
  { id: 'agua', nome: 'Água para beber', categoria: 'Água e comida', quantidade: (c) => `${c.pessoas * LITROS_POR_PESSOA_DIA * DIAS_DE_AUTONOMIA} litros`, dica: '4 litros por pessoa por dia, para 3 dias. Guarde em casa, em garrafas fechadas, e leve na mochila só 1 garrafa por pessoa. Troque a cada 6 meses.' },
  { id: 'comida', nome: 'Comida que não estraga', categoria: 'Água e comida', quantidade: (c) => `para ${c.pessoas} ${c.pessoas === 1 ? 'pessoa' : 'pessoas'} por 3 dias`, dica: 'Enlatados com abridor, biscoitos, castanhas, leite em pó.' },
  { id: 'lanterna', nome: 'Lanterna', categoria: 'Luz e comunicação', dica: 'Vela pode causar incêndio.' },
  { id: 'pilhas', nome: 'Pilhas extras', categoria: 'Luz e comunicação' },
  { id: 'radio', nome: 'Rádio a pilha', categoria: 'Luz e comunicação', dica: 'Para ouvir avisos quando a internet cair.' },
  { id: 'powerbank', nome: 'Carregador portátil de celular, carregado', categoria: 'Luz e comunicação' },
  { id: 'apito', nome: 'Apito', categoria: 'Luz e comunicação', dica: 'Para pedir ajuda sem gastar a voz.' },
  { id: 'primeiros-socorros', nome: 'Kit de primeiros socorros', categoria: 'Saúde e higiene', dica: 'Gaze, esparadrapo, soro fisiológico e luvas.' },
  { id: 'higiene', nome: 'Sabonete, escova e pasta de dente, absorventes', categoria: 'Saúde e higiene' },
  { id: 'alcool', nome: 'Álcool em gel', categoria: 'Saúde e higiene' },
  { id: 'remedios', nome: 'Remédios que a pessoa toma todo dia', categoria: 'Saúde e higiene', membros: ['cronico', 'idoso'], dica: 'Pergunte no posto de saúde quanto guardar. O app não indica remédio nem dose.' },
  { id: 'receitas', nome: 'Foto das receitas no celular', categoria: 'Documentos', membros: ['cronico', 'idoso', 'gestante'], gratis: true },
  { id: 'vacinas', nome: 'Carteira de vacinação de todos da casa', categoria: 'Documentos', dica: 'Pode ser foto no celular. Ajuda o posto de saúde a saber se falta vacina, como a do tétano.', gratis: true },
  { id: 'docs', nome: 'Documentos em saco plástico fechado', categoria: 'Documentos', dica: 'RG, CPF, cartão do SUS. Use um saco que já tem em casa.', gratis: true },
  { id: 'dinheiro', nome: 'Dinheiro trocado', categoria: 'Documentos', dica: 'Sem luz, a maquininha e o Pix podem parar.' },
  { id: 'lista-contatos', nome: 'Lista de contatos em papel', categoria: 'Documentos', dica: 'Pode ser escrita à mão.', gratis: true },
  { id: 'botas', nome: 'Botas e luvas de borracha', categoria: 'Proteção', riscos: ['chuva'] },
  { id: 'capa', nome: 'Capa de chuva', categoria: 'Proteção', riscos: ['chuva', 'vendaval'] },
  { id: 'lona', nome: 'Lona plástica e fita adesiva larga', categoria: 'Proteção', riscos: ['vendaval'], dica: 'Para cobrir telhado ou janela quebrada depois do temporal.' },
  { id: 'cobertor', nome: 'Cobertor e agasalho extra', categoria: 'Proteção', riscos: ['frio'], quantidade: (c) => `${c.pessoas} ${c.pessoas === 1 ? 'conjunto' : 'conjuntos'}`, dica: 'Inclua gorro, meias e luvas.' },
  { id: 'manta-termica', nome: 'Manta térmica (a manta prateada)', categoria: 'Proteção', riscos: ['frio', 'chuva'], dica: 'Leve e barata. Ajuda a manter o corpo quente.' },
  { id: 'sacos', nome: 'Sacolas plásticas', categoria: 'Proteção', riscos: ['chuva'], dica: 'Guarde as do mercado. Protegem roupa e documento.', gratis: true },
  { id: 'chapeu', nome: 'Chapéu ou boné e protetor solar', categoria: 'Proteção', riscos: ['calor'] },
  { id: 'garrafas', nome: 'Garrafas para água', categoria: 'Proteção', riscos: ['calor', 'seca'], quantidade: (c) => `${c.pessoas}`, dica: 'Pode ser garrafa PET bem lavada.', gratis: true },
  { id: 'mascara', nome: 'Máscaras PFF2 (as mais grossas, da farmácia)', categoria: 'Proteção', riscos: ['fumaca'], quantidade: (c) => `${c.pessoas * 2}` },
  { id: 'repelente', nome: 'Repelente', categoria: 'Proteção', riscos: ['dengue'] },
  { id: 'fraldas', nome: 'Fraldas e lenços umedecidos', categoria: 'Cuidados especiais', membros: ['bebe'], quantidade: (c) => `para ${c.membros.bebe ?? 1} ${(c.membros.bebe ?? 1) > 1 ? 'bebês' : 'bebê'} por 3 dias` },
  { id: 'leite', nome: 'Leite, mamadeira e papinhas', categoria: 'Cuidados especiais', membros: ['bebe'] },
  { id: 'brinquedo', nome: 'Um brinquedo ou livro', categoria: 'Cuidados especiais', membros: ['crianca'], dica: 'Ajuda a criança a se acalmar fora de casa.', gratis: true },
  { id: 'cartao-gestante', nome: 'Cartão da gestante (pré-natal)', categoria: 'Cuidados especiais', membros: ['gestante'] },
  { id: 'oculos', nome: 'Óculos reserva e aparelho de ouvido com pilhas', categoria: 'Cuidados especiais', membros: ['idoso', 'pcd'] },
  { id: 'mobilidade', nome: 'Bengala, andador ou bateria da cadeira de rodas', categoria: 'Cuidados especiais', membros: ['pcd'] },
  { id: 'racao', nome: 'Ração, água e vasilha dos animais', categoria: 'Cuidados especiais', membros: ['pet'], quantidade: () => 'para 3 dias' },
  { id: 'caixa-pet', nome: 'Caixa de transporte e coleira com telefone', categoria: 'Cuidados especiais', membros: ['pet'] },
];
