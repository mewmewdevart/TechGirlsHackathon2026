import { ALERTAS_POR_MEMBRO, sinaisOrdenados } from '../data/sinaisSaude';
import { codificarFicha, linkDaFicha, perfilDaFicha, prioridadeVisita, ROTULO_PRIORIDADE, type FichaFamilia } from './acs';
import { NOME_MEMBRO, ORDEM_MEMBROS } from './format';
import { enderecoCurto, localDoPerfil } from './local';
import { gerarKit, gerarTarefas, riscosDoMunicipio, riscosOrdenados } from './plano';

/** Quantos passos e sinais entram na ficha: o bastante para uma folha só. */
const PASSOS_NA_FICHA = 5;
const SINAIS_NA_FICHA = 3;

/** Tudo que a tela e o papel mostram de uma ficha. */
export function dadosDaFicha(ficha: FichaFamilia) {
  const perfil = perfilDaFicha(ficha);
  const municipio = localDoPerfil(perfil);
  const quem = ORDEM_MEMBROS.filter((t) => ficha.membros[t]).map((t) => {
    const n = ficha.membros[t] ?? 1;
    return `${n} ${(n === 1 ? NOME_MEMBRO[t].singular : NOME_MEMBRO[t].plural).toLowerCase()}`;
  });
  return {
    lugar: enderecoCurto(ficha.endereco),
    pessoas: `${ficha.pessoas} ${ficha.pessoas === 1 ? 'pessoa' : 'pessoas'}`,
    quem,
    prioridade: prioridadeVisita(ficha),
    riscos: riscosOrdenados(municipio).filter((r) => r.nivel !== 'baixo').slice(0, 3),
    passos: gerarTarefas(perfil, municipio).slice(0, PASSOS_NA_FICHA),
    kit: gerarKit(perfil, municipio),
    sinais: sinaisOrdenados(riscosDoMunicipio(municipio)).daRegiao.slice(0, SINAIS_NA_FICHA),
    especiais: ORDEM_MEMBROS.filter((t) => t !== 'pet' && ficha.membros[t] && ALERTAS_POR_MEMBRO[t]),
    link: linkDaFicha(codificarFicha(ficha)),
  };
}

export function fichaEmVoz(ficha: FichaFamilia) {
  const d = dadosDaFicha(ficha);
  return `Ficha da casa em ${d.lugar}. ${ROTULO_PRIORIDADE[d.prioridade.nivel]} na visita. Primeiros passos: ${d.passos.map((t, i) => `${i + 1}. ${t.titulo}.`).join(' ')}`;
}
