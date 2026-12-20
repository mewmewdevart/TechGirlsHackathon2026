import { Check, ChevronDown, ChevronRight, RotateCw } from 'lucide-react';
import { cx } from '../../lib/cx';
import { dataCurta } from '../../lib/format';
import type { PassoDoPlano, SituacaoTarefa, Tarefa } from '../../lib/plano';
import { href } from '../../lib/router';
import { acoes } from '../../lib/store';
import { avisar } from '../../lib/toast';
import { Botao, LinkBotao } from '../atoms/Botao';
import { Checar } from '../atoms/Checar';
import { Selo, type TomSelo } from '../atoms/Selo';
import { BotaoOuvir } from './BotaoOuvir';

const SITUACAO: Record<SituacaoTarefa, { rotulo: string; tom: TomSelo }> = {
  feita: { rotulo: 'Feito', tom: 'feito' },
  repetir: { rotulo: 'Hora de repetir', tom: 'mar' },
  agora: { rotulo: 'Agora', tom: 'semana' },
  depois: { rotulo: 'Depois', tom: 'depois' },
};

const ROTULO_LINK = { kit: 'Abrir a mochila', plano: 'Abrir o plano familiar', emergencia: 'Ver postos perto' } as const;

function textoCiclo(dias: number): string {
  if (dias === 7) return 'toda semana';
  if (dias % 30 === 0) return dias === 30 ? 'todo mês' : `a cada ${dias / 30} meses`;
  return `a cada ${dias} dias`;
}

function textoSelo({ tarefa, situacao, automatica, repetirEm }: PassoDoPlano): string {
  if (automatica) return 'kit' in tarefa.concluidaPor! ? 'Feito na mochila' : 'Feito no plano familiar';
  if (situacao === 'feita' && repetirEm) return `Feito · de novo em ${dataCurta(repetirEm)}`;
  if (situacao !== 'feita' && tarefa.repetirDias) return `${SITUACAO[situacao].rotulo} · ${textoCiclo(tarefa.repetirDias)}`;
  return SITUACAO[situacao].rotulo;
}

function alternar(tarefa: Tarefa, feita: boolean, feitaEm?: string) {
  if (feita) {
    acoes.definirTarefa(tarefa.id);
    avisar(`Desmarcado: ${tarefa.titulo}`, { tipo: 'info', acao: { rotulo: 'Desfazer', fn: () => acoes.definirTarefa(tarefa.id, feitaEm) } });
    return;
  }
  acoes.definirTarefa(tarefa.id, new Date().toISOString());
  avisar(`Feito: ${tarefa.titulo}`, { acao: { rotulo: 'Desfazer', fn: () => acoes.definirTarefa(tarefa.id, feitaEm) } });
}

export function TarefaItem({ passo }: { passo: PassoDoPlano }) {
  const { tarefa, situacao, automatica, feitaEm } = passo;
  const feita = situacao === 'feita';
  const idInput = `tarefa-${tarefa.id}`;
  const destino = tarefa.link ? href(tarefa.link) : tarefa.guia ? href(`guias/${tarefa.guia}`) : null;
  const rotuloDestino = tarefa.link ? ROTULO_LINK[tarefa.link] : 'Como fazer';
  const { tom } = SITUACAO[situacao];
  const selo = (
    <span id={`${idInput}-situacao`}>
      <Selo tom={tom}>
        {situacao === 'repetir' && <RotateCw aria-hidden size={13} />}
        {textoSelo(passo)}
      </Selo>
    </span>
  );

  return (
    <li className="relative flex gap-3.5 pb-3 before:absolute before:top-10 before:bottom-0 before:left-[15px] before:border-l-2 before:border-dashed before:border-borda-forte last:pb-0 last:before:hidden">
      <label htmlFor={idInput} className="relative z-10 pt-3.5">
        <Checar
          id={idInput}
          checked={feita}
          disabled={automatica}
          onChange={() => alternar(tarefa, feita, feitaEm)}
          aria-describedby={`${idInput}-situacao`}
        />
        <span className="sr-only">{feita ? 'Desmarcar' : 'Marcar como feito'}: {tarefa.titulo}</span>
      </label>
      <div className={cx('min-w-0 flex-1 rounded-cartao border border-borda/80 bg-white shadow-cartao', feita && 'opacity-75')}>
        {feita ? (
          <div className="flex flex-col items-start gap-2 px-4 py-3.5">
            <p className="font-bold text-tinta-2 line-through decoration-2">{tarefa.titulo}</p>
            {selo}
          </div>
        ) : (
          <details className="group">
            <summary className="flex cursor-pointer list-none items-start gap-3 rounded-cartao px-4 py-3.5 transition-colors hover:bg-areia/60 [&::-webkit-details-marker]:hidden">
              <span className="flex min-w-0 flex-1 flex-col items-start gap-2">
                <span className="font-bold">{tarefa.titulo}</span>
                {selo}
              </span>
              <span className="inline-flex min-h-8 flex-none items-center gap-1 rounded-full bg-mar-suave px-3 text-sm font-bold text-mar-forte">
                <span className="group-open:hidden">Como fazer?</span>
                <span className="hidden group-open:inline">Fechar</span>
                <ChevronDown aria-hidden size={16} className="transition-transform group-open:rotate-180" />
              </span>
            </summary>
            <div className="flex flex-col gap-1 border-t border-borda px-4 pt-3 pb-4">
              <div className="flex items-start gap-2">
                <p className="flex-1 text-tinta-2">{tarefa.detalhe}</p>
                <BotaoOuvir compacto texto={`${tarefa.titulo}. ${tarefa.detalhe}`} />
              </div>
              {(!automatica || destino) && (
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                  {!automatica && (
                    <Botao variante="sucesso" className="w-full sm:w-auto" onClick={() => alternar(tarefa, feita, feitaEm)}>
                      <Check aria-hidden size={18} strokeWidth={3} /> Marcar como feito
                    </Botao>
                  )}
                  {destino && (
                    <LinkBotao href={destino} variante="secundario" className="w-full sm:w-auto">
                      {rotuloDestino} <ChevronRight aria-hidden size={18} />
                    </LinkBotao>
                  )}
                </div>
              )}
            </div>
          </details>
        )}
      </div>
    </li>
  );
}
