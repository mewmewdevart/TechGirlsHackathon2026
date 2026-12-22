import { GUIAS } from '../data/guias';
import { ITENS_KIT } from '../data/kit';
import { TAREFAS } from '../data/tarefas';
import { semAcento } from './format';

export type TipoResultado = 'pagina' | 'guia' | 'passo' | 'mochila';

export interface Resultado {
  id: string;
  titulo: string;
  onde: string;
  rota: string;
  tipo: TipoResultado;
  texto: string;
}

const PAGINAS: Resultado[] = [
  { id: 'p-plano', titulo: 'Meu plano', onde: 'Página', rota: 'inicio', tipo: 'pagina', texto: 'inicio tempo clima previsao chuva calor avisos' },
  { id: 'p-passos', titulo: 'Passos', onde: 'Página', rota: 'preparo', tipo: 'pagina', texto: 'tarefas missao semana preparo' },
  { id: 'p-mochila', titulo: 'Mochila de emergência', onde: 'Página', rota: 'kit', tipo: 'pagina', texto: 'kit mochila itens agua lanterna' },
  { id: 'p-familia', titulo: 'Plano familiar de emergência', onde: 'Página', rota: 'plano', tipo: 'pagina', texto: 'contatos ponto de encontro rota saida imprimir' },
  { id: 'p-emergencia', titulo: 'Emergência', onde: 'Página', rota: 'emergencia', tipo: 'pagina', texto: 'samu 192 bombeiros 193 defesa civil 199 policia 190 ubs upa abrigo posto' },
  { id: 'p-fora', titulo: 'Estou fora de casa', onde: 'Página', rota: 'fora', tipo: 'pagina', texto: 'rua carro moto onibus trem metro estacao alagamento enchente arvore fio raio onde estou localizacao gps' },
  { id: 'p-saude', titulo: 'Quando procurar a UBS', onde: 'Página', rota: 'saude', tipo: 'pagina', texto: 'ubs posto de saude upa febre leptospirose diarreia desidratacao soro insolacao calor frio hipotermia falta de ar fumaca dengue tetano picada cobra escorpiao tristeza ansiedade cvv 188 depois da enchente' },
  { id: 'p-acs', titulo: 'Modo Agente de Saúde', onde: 'Página', rota: 'acs', tipo: 'pagina', texto: 'agente comunitario de saude acs visita familia ficha imprimir qr code equipe ubs atencao primaria' },
  { id: 'p-privacidade', titulo: 'Política de Privacidade', onde: 'Página', rota: 'privacidade', tipo: 'pagina', texto: 'privacidade dados lgpd cep localizacao gps apagar cookies' },
  { id: 'p-ajustes', titulo: 'Ajustes', onde: 'Página', rota: 'ajustes', tipo: 'pagina', texto: 'cep endereco pessoas copia backup apagar letra maior instalar' },
];

const INDICE: Resultado[] = [
  ...PAGINAS,
  ...GUIAS.map((g): Resultado => ({
    id: `g-${g.id}`, titulo: g.titulo, onde: 'O que fazer', rota: `guias/${g.id}`, tipo: 'guia',
    texto: [g.titulo, g.resumo, ...g.antes, ...g.durante, ...g.depois, ...g.saude, ...g.sinais].join(' '),
  })),
  ...TAREFAS.map((t): Resultado => ({ id: `t-${t.id}`, titulo: t.titulo, onde: 'Passos', rota: 'preparo', tipo: 'passo', texto: `${t.titulo} ${t.detalhe}` })),
  ...ITENS_KIT.map((i): Resultado => ({ id: `k-${i.id}`, titulo: i.nome, onde: 'Mochila', rota: 'kit', tipo: 'mochila', texto: `${i.nome} ${i.dica ?? ''}` })),
].map((r) => ({ ...r, texto: semAcento(`${r.titulo} ${r.texto}`) }));

export function buscar(termo: string, limite = 12): Resultado[] {
  const palavras = semAcento(termo).split(/\s+/).filter((p) => p.length > 1);
  if (!palavras.length) return [];
  return INDICE.filter((r) => palavras.every((p) => r.texto.includes(p)))
    .sort((a, b) => Number(semAcento(b.titulo).includes(palavras[0])) - Number(semAcento(a.titulo).includes(palavras[0])))
    .slice(0, limite);
}

export const SUGESTOES_BUSCA = ['enchente', 'calor', 'água', 'remédios', 'abrigo', 'documentos'];
