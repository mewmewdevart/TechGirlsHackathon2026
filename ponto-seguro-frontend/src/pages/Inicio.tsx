import { useEffect } from 'react';
import type { Contexto } from '../app/contexto';
import { AvisoSaude } from '../components/molecules/AvisoSaude';
import { PilulaCep } from '../components/molecules/PilulaCep';
import { AlertaEstacao } from '../components/organisms/AlertaEstacao';
import { CartaoAr } from '../components/organisms/CartaoAr';
import { CartaoAvisos } from '../components/organisms/CartaoAvisos';
import { CartaoInstalar } from '../components/organisms/CartaoInstalar';
import { CartaoTempo } from '../components/organisms/CartaoTempo';
import { MissaoSemana } from '../components/organisms/MissaoSemana';
import { PrevisaoSemana } from '../components/organisms/PrevisaoSemana';
import { ResumoCasa } from '../components/organisms/ResumoCasa';
import { useAlertasDaCasa } from '../hooks/useAlertasDaCasa';
import { useClima } from '../lib/clima';
import { useTituloPagina } from '../lib/hooks';
import { useInstalar } from '../lib/instalar';
import { ehExemplo } from '../lib/local';
import { gerarKit, organizarPassos, pendenciasPlano, pessoasNaCasa, semanaDe } from '../lib/plano';
import { acoes } from '../lib/store';

export function Inicio({ estado, perfil, municipio }: Contexto) {
  useTituloPagina('Meu plano');
  const passos = organizarPassos(perfil, municipio, estado);
  const tarefas = passos.map((p) => p.tarefa);
  const kit = gerarKit(perfil, municipio);
  const feita = (id: string) => passos.some((p) => p.tarefa.id === id && p.situacao === 'feita');
  const feitas = passos.filter((p) => p.situacao === 'feita').length;
  const noKit = kit.filter((i) => estado.kitTenho[i.id]).length;
  // A fila já vem por prioridade: o primeiro que não está feito é o próximo passo.
  const proxima = passos.find((p) => p.situacao !== 'feita')?.tarefa;
  const pessoas = pessoasNaCasa(perfil);
  const { podeInstalar, instalar, aparelho } = useInstalar();
  const clima = useClima(perfil);
  const oficiais = useAlertasDaCasa(perfil);
  const exemplo = ehExemplo(perfil);

  const semana = semanaDe();
  const salva = estado.missao;
  const missaoValida = Boolean(salva && salva.semana === semana && tarefas.some((t) => t.id === salva.tarefaId));
  useEffect(() => {
    if (!missaoValida && proxima) acoes.definirMissao(semana, proxima.id);
  }, [missaoValida, proxima, semana]);
  const missao = missaoValida ? tarefas.find((t) => t.id === salva?.tarefaId) : proxima;
  const missaoFeita = Boolean(missao && feita(missao.id));

  return (
    <div className="flex flex-col gap-5">
      <h1 tabIndex={-1} className="sr-only">Meu plano em {perfil.endereco.cidade}</h1>
      <PilulaCep endereco={perfil.endereco} pessoas={pessoas} exemplo={exemplo} />
      {exemplo && (
        <p className="rounded-md bg-pessego-suave px-4 py-2.5 text-sm text-tinta">
          <strong>Exemplo fictício:</strong> a família, a cidade e os postos são inventados. Para a demonstração, o tempo e os alertas do INMET são{' '}
          <strong>reais, de uma cidade do {perfil.endereco.uf}</strong>.
        </p>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="order-1">
            <CartaoTempo
              s={clima}
              local={perfil.endereco.bairro ? `${perfil.endereco.bairro}, ${perfil.endereco.cidade}` : perfil.endereco.cidade}
            />
          </div>
          <div className="order-4 min-w-0 lg:order-2">
            <PrevisaoSemana clima={clima.clima} carregando={clima.estado === 'carregando'} />
          </div>
          {missao && !missaoFeita && (
            <div className="order-3">
              <MissaoSemana titulo={missao.titulo} />
            </div>
          )}
          <div className="order-2 lg:order-4">
            <ResumoCasa
              feitas={feitas}
              totalTarefas={tarefas.length}
              noKit={noKit}
              totalKit={kit.length}
              pessoas={pessoas}
              faltaFamilia={pendenciasPlano(estado.plano)}
              missaoFeita={Boolean(missao && missaoFeita)}
            />
          </div>
        </div>
        <aside aria-label="Avisos e alertas" className="flex flex-col gap-4">
          <CartaoAvisos oficiais={oficiais} cidade={exemplo ? `uma cidade real do ${perfil.endereco.uf}` : perfil.endereco.cidade} cep={perfil.endereco.cep} uf={perfil.endereco.uf} />
          <CartaoAr clima={clima.clima} carregando={clima.estado === 'carregando'} />
          <AlertaEstacao municipio={municipio} uf={perfil.endereco.uf} />
          {podeInstalar && <CartaoInstalar onInstalar={instalar} aparelho={aparelho} />}
        </aside>
      </div>

      <AvisoSaude compacto />
    </div>
  );
}
