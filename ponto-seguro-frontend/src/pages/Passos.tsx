import { useState } from 'react';
import { Printer } from 'lucide-react';
import type { Contexto } from '../app/contexto';
import { Botao } from '../components/atoms/Botao';
import { Cartao } from '../components/atoms/Cartao';
import { Selo, type TomSelo } from '../components/atoms/Selo';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { Fala } from '../components/molecules/Fala';
import { Instrucao } from '../components/molecules/Instrucao';
import { Interruptor } from '../components/molecules/Interruptor';
import { Progresso } from '../components/molecules/Progresso';
import { TarefaItem } from '../components/molecules/TarefaItem';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { NOME_RISCO_CURTO } from '../lib/format';
import { moraEmAreaDeRisco, organizarPassos, pessoasNaCasa, porcentagem, riscosOrdenados, type PassoDoPlano } from '../lib/plano';
import { href } from '../lib/router';

type IdGrupo = 'agora' | 'depois' | 'feita';

interface Grupo {
  id: IdGrupo;
  titulo: string;
  itens: PassoDoPlano[];
}

const TOM_CONTAGEM: Record<IdGrupo, TomSelo> = {
  agora: 'semana',
  depois: 'depois',
  feita: 'feito',
};

export function Passos({ estado, perfil, municipio }: Contexto) {
  const lista = organizarPassos(perfil, municipio, estado);
  const feitas = lista.filter((x) => x.situacao === 'feita');
  const [mostrarFeitas, setMostrarFeitas] = useState(feitas.length === lista.length);

  const agora = lista.filter((x) => x.situacao === 'agora' || x.situacao === 'repetir');
  const depois = lista.filter((x) => x.situacao === 'depois');
  const repetir = agora.filter((x) => x.situacao === 'repetir').length;
  const grupos: Grupo[] = [
    { id: 'agora', titulo: 'Agora', itens: agora },
    { id: 'depois', titulo: 'Depois', itens: depois },
    ...(mostrarFeitas ? [{ id: 'feita' as const, titulo: 'Feitos', itens: feitas }] : []),
  ];
  const pessoas = pessoasNaCasa(perfil);
  const risco = moraEmAreaDeRisco(perfil, municipio);
  const principais = riscosOrdenados(municipio).filter((r) => r.nivel !== 'baixo').slice(0, 3).map((r) => NOME_RISCO_CURTO[r.risco]).join(', ');

  const passosEmVoz = () => {
    if (feitas.length === lista.length) {
      return 'Todos os passos foram feitos. Os passos que se repetem voltam para a lista quando for hora de fazer de novo.';
    }
    const partes = [`Você fez ${feitas.length} de ${lista.length} passos.`];
    if (agora.length) partes.push(`Para agora: ${agora.map((p) => p.tarefa.titulo).join('. ')}.`);
    if (depois.length) partes.push(`Para depois: ${depois.map((p) => p.tarefa.titulo).join('. ')}.`);
    return partes.join(' ');
  };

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
      acoes={
        <>
          <BotaoOuvir rotulo="Ouvir passos" texto={passosEmVoz} />
          <Botao variante="secundario" tamanho="pequeno" onClick={() => window.print()}>
            <Printer aria-hidden size={16} /> Imprimir passos
          </Botao>
        </>
      }
    >
      {feitas.length === lista.length ? (
        <Fala pose="festa" tom="menta" titulo="Todos os passos feitos.">
          Os passos que se repetem voltam para a lista quando for hora de fazer de novo.
        </Fala>
      ) : repetir > 0 ? (
        <Instrucao>
          {repetir === 1 ? 'Um passo voltou' : `${repetir} passos voltaram`} porque é hora de fazer de novo. Comece pelo primeiro.
        </Instrucao>
      ) : (
        <Instrucao>Faça um de cada vez, começando pelo primeiro. Pensados para {principais}.</Instrucao>
      )}

      <Cartao className="flex flex-col gap-4">
        <Progresso valor={porcentagem(feitas.length, lista.length)} rotulo={`${feitas.length} de ${lista.length} passos feitos`} />
        <ul aria-label="Resumo dos passos" className="flex flex-wrap gap-2">
          <li>
            <Selo tom="semana">{agora.length} para agora</Selo>
          </li>
          {repetir > 0 && (
            <li>
              <Selo tom="mar">{repetir} para repetir</Selo>
            </li>
          )}
          <li>
            <Selo tom="feito">
              {feitas.length} feito{feitas.length === 1 ? '' : 's'}
            </Selo>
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
              <Selo tom={TOM_CONTAGEM[g.id]}>{g.itens.length}</Selo>
            </h2>
            <ol className="flex flex-col">
              {g.itens.map((passo) => <TarefaItem key={passo.tarefa.id} passo={passo} />)}
            </ol>
          </section>
        ),
      )}
    </ModeloPagina>
  );
}
