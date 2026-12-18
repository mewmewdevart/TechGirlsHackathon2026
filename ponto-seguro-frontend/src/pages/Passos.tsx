import { useState } from 'react';
import type { Contexto } from '../app/contexto';
import { Cartao } from '../components/atoms/Cartao';
import { Fala } from '../components/molecules/Fala';
import { Instrucao } from '../components/molecules/Instrucao';
import { Interruptor } from '../components/molecules/Interruptor';
import { Progresso } from '../components/molecules/Progresso';
import { TarefaItem } from '../components/molecules/TarefaItem';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { cx } from '../lib/cx';
import { NOME_RISCO_CURTO } from '../lib/format';
import { gerarTarefas, moraEmAreaDeRisco, pessoasNaCasa, porcentagem, riscosOrdenados, situacaoTarefa, type SituacaoTarefa, type Tarefa } from '../lib/plano';
import { href } from '../lib/router';

interface Grupo {
  id: SituacaoTarefa;
  titulo: string;
  itens: { tarefa: Tarefa; situacao: SituacaoTarefa }[];
}

const COR_CONTAGEM: Record<SituacaoTarefa, string> = {
  atrasada: 'bg-perigo-suave text-perigo-forte',
  'esta-semana': 'bg-alerta-suave text-alerta',
  depois: 'bg-areia-3 text-tinta-2',
  feita: 'bg-mato-suave text-mato',
};

export function Passos({ estado, perfil, municipio }: Contexto) {
  const tarefas = gerarTarefas(perfil, municipio);
  const lista = tarefas.map((tarefa) => ({ tarefa, situacao: situacaoTarefa(tarefa, estado.tarefasFeitas) }));
  const feitas = lista.filter((x) => x.situacao === 'feita');
  const [mostrarFeitas, setMostrarFeitas] = useState(feitas.length === tarefas.length);

  const da = (s: SituacaoTarefa) => lista.filter((x) => x.situacao === s);
  const grupos: Grupo[] = [
    { id: 'atrasada', titulo: 'Atrasados', itens: da('atrasada') },
    { id: 'esta-semana', titulo: 'Para esta semana', itens: da('esta-semana') },
    { id: 'depois', titulo: 'Depois', itens: da('depois') },
    ...(mostrarFeitas ? [{ id: 'feita' as const, titulo: 'Feitos', itens: feitas }] : []),
  ];
  const atrasados = grupos[0].itens.length;
  const pessoas = pessoasNaCasa(perfil);
  const risco = moraEmAreaDeRisco(perfil, municipio);
  const principais = riscosOrdenados(municipio).filter((r) => r.nivel !== 'baixo').slice(0, 3).map((r) => NOME_RISCO_CURTO[r.risco]).join(', ');

  return (
    <ModeloPagina
      titulo="Passos"
      voltar="inicio"
      subtitulo={
        <>
          {pessoas} {pessoas === 1 ? 'pessoa' : 'pessoas'} · {municipio.nome}
          {risco ? ' · área de risco' : ''} · <a href={href('perfil')}>Mudar respostas</a>
        </>
      }
    >
      {feitas.length === tarefas.length ? (
        <Fala pose="festa" tom="menta" titulo="Todos os passos feitos.">Revise a mochila e o plano familiar daqui a 6 meses.</Fala>
      ) : atrasados > 0 ? (
        <Instrucao tom="atencao">
          {atrasados} {atrasados === 1 ? 'passo passou' : 'passos passaram'} do prazo. Não tem problema: faça um de cada vez, começando pelo primeiro.
        </Instrucao>
      ) : (
        <Instrucao>Em ordem de prazo. Pensados para {principais}.</Instrucao>
      )}

      <Cartao className="flex flex-col gap-4">
        <Progresso valor={porcentagem(feitas.length, tarefas.length)} rotulo={`${feitas.length} de ${tarefas.length} passos feitos`} />
        <ul aria-label="Resumo dos passos" className="flex flex-wrap gap-2 text-sm">
          {atrasados > 0 && (
            <li className="rounded-full bg-perigo-suave px-3 py-1 text-perigo-forte">
              <strong>{atrasados}</strong> atrasado{atrasados === 1 ? '' : 's'}
            </li>
          )}
          <li className="rounded-full bg-alerta-suave px-3 py-1 text-alerta">
            <strong>{grupos[1].itens.length}</strong> nesta semana
          </li>
          <li className="rounded-full bg-mato-suave px-3 py-1 text-mato">
            <strong>{feitas.length}</strong> feito{feitas.length === 1 ? '' : 's'}
          </li>
        </ul>
        <Interruptor marcado={mostrarFeitas} onChange={setMostrarFeitas}>
          <strong>Mostrar os feitos</strong>
        </Interruptor>
      </Cartao>

      {grupos.map((g) =>
        g.itens.length === 0 ? null : (
          <section key={g.id} aria-labelledby={`grupo-${g.id}`} className="flex flex-col gap-3">
            <h2 id={`grupo-${g.id}`} className="flex items-center gap-2 text-xl">
              {g.titulo}
              <span className={cx('rounded-full px-2.5 py-0.5 text-sm', COR_CONTAGEM[g.id])}>{g.itens.length}</span>
            </h2>
            <ol className="flex flex-col">
              {g.itens.map(({ tarefa, situacao }) => <TarefaItem key={tarefa.id} tarefa={tarefa} situacao={situacao} />)}
            </ol>
          </section>
        ),
      )}
    </ModeloPagina>
  );
}
