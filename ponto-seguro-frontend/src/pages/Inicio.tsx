import { useEffect } from 'react';
import type { Contexto } from '../app/contexto';
import { Mascote } from '../components/atoms/Mascote';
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
import { avisosDoTempo, useClima } from '../lib/clima';
import { useInstalar, useTituloPagina } from '../lib/hooks';
import { ehExemplo } from '../lib/local';
import { gerarKit, gerarTarefas, pendenciasPlano, pessoasNaCasa, semanaDe } from '../lib/plano';
import { acoes } from '../lib/store';

function saudacao(): string {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia!' : h < 18 ? 'Boa tarde!' : 'Boa noite!';
}

const dataDeHoje = () => new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

export function Inicio({ estado, perfil, municipio }: Contexto) {
  useTituloPagina('Minha casa');
  const tarefas = gerarTarefas(perfil, municipio);
  const kit = gerarKit(perfil, municipio);
  const feitas = tarefas.filter((t) => estado.tarefasFeitas[t.id]).length;
  const noKit = kit.filter((i) => estado.kitTenho[i.id]).length;
  const proxima = tarefas.find((t) => !estado.tarefasFeitas[t.id]);
  const pessoas = pessoasNaCasa(perfil);
  const { podeInstalar, instalar } = useInstalar();
  const clima = useClima(perfil);
  const avisos = clima.clima ? avisosDoTempo(clima.clima) : [];

  const semana = semanaDe();
  const salva = estado.missao;
  const missaoValida = Boolean(salva && salva.semana === semana && tarefas.some((t) => t.id === salva.tarefaId));
  useEffect(() => {
    if (!missaoValida && proxima) acoes.definirMissao(semana, proxima.id);
  }, [missaoValida, proxima, semana]);
  const missao = missaoValida ? tarefas.find((t) => t.id === salva?.tarefaId) : proxima;
  const missaoFeita = Boolean(missao && estado.tarefasFeitas[missao.id]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 tabIndex={-1} className="text-[clamp(1.7rem,5vw,2.2rem)] outline-none">{saudacao()}</h1>
          <p className="text-tinta-2 first-letter:uppercase">{dataDeHoje()}</p>
        </div>
        <span className="grid size-18 flex-none place-items-center overflow-hidden rounded-full bg-pessego shadow-cartao">
          <Mascote pose="oi" tamanho={64} />
        </span>
      </div>

      <PilulaCep endereco={perfil.endereco} pessoas={pessoas} exemplo={ehExemplo(perfil)} />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex flex-col gap-5">
          <div className="order-1">
            <CartaoTempo s={clima} cidade={perfil.endereco.cidade} />
          </div>
          <div className="order-4 lg:order-2">
            <PrevisaoSemana clima={clima.clima} />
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
          <CartaoAvisos s={clima} avisos={avisos} />
          <CartaoAr clima={clima.clima} />
          <AlertaEstacao municipio={municipio} />
          {podeInstalar && <CartaoInstalar onInstalar={instalar} />}
        </aside>
      </div>

      <AvisoSaude compacto />
    </div>
  );
}
