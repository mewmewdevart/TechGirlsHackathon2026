import type { ReactNode } from 'react';
import { Contrast, Pause, RotateCcw, Underline, UnfoldVertical, type LucideIcon } from 'lucide-react';
import { Botao } from '../components/atoms/Botao';
import { Cartao } from '../components/atoms/Cartao';
import { Mascote } from '../components/atoms/Mascote';
import { Interruptor } from '../components/molecules/Interruptor';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { leituraAlterada, mudarTamanho, TAMANHOS_TEXTO } from '../lib/leitura';
import { href } from '../lib/router';
import { acoes } from '../lib/store';
import { avisar } from '../lib/toast';
import type { Preferencias } from '../lib/types';

type Chave = Exclude<keyof Preferencias, 'tamanhoTexto' | 'somNotificacoes'>;

const OPCOES: { chave: Chave; titulo: string; detalhe: string; icone: LucideIcon }[] = [
  { chave: 'altoContraste', titulo: 'Alto contraste', detalhe: 'Cores mais fortes para ler melhor, até no sol', icone: Contrast },
  { chave: 'destacarLinks', titulo: 'Destacar links', detalhe: 'Sublinhar os links para achar mais fácil', icone: Underline },
  { chave: 'reduzirAnimacoes', titulo: 'Reduzir animações', detalhe: 'Tirar os movimentos da tela', icone: Pause },
  { chave: 'espacoLinhas', titulo: 'Espaço entre linhas', detalhe: 'Mais espaço entre as linhas do texto', icone: UnfoldVertical },
];

function BotaoTamanho({ rotulo, desativado, onClick, children }: { rotulo: string; desativado: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      title={rotulo}
      disabled={desativado}
      onClick={onClick}
      className="inline-grid size-12 flex-none @max-[15rem]/tamanho:size-10 place-items-center rounded-full border border-borda-forte bg-white font-bold text-tinta shadow-cartao transition hover:border-mar hover:bg-mar-suave disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-borda-forte disabled:hover:bg-white"
    >
      {children}
    </button>
  );
}

export function Leitura({ preferencias }: { preferencias: Preferencias }) {
  const tamanho = preferencias.tamanhoTexto;
  const menor = TAMANHOS_TEXTO[0];
  const maior = TAMANHOS_TEXTO[TAMANHOS_TEXTO.length - 1];

  const alterarTamanho = (direcao: 1 | -1) => {
    const novo = mudarTamanho(tamanho, direcao);
    acoes.definirLeitura({ tamanhoTexto: novo });
    avisar(`Tamanho do texto: ${novo}%.`, { tipo: 'info' });
  };

  const restaurar = () => {
    acoes.restaurarLeitura();
    avisar('A leitura voltou ao normal.', { tipo: 'info' });
  };

  return (
    <ModeloPagina titulo="Ajustes de leitura" subtitulo="Deixe o Ponto Seguro mais fácil de ler e usar." voltar="inicio">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex flex-col gap-5">
          <Cartao as="section" aria-labelledby="tamanho-texto" className="@container/tamanho flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 flex-1 basis-48">
              <h2 id="tamanho-texto" className="text-lg">Tamanho do texto</h2>
              <p className="text-sm text-tinta-2">Deixe as letras maiores ou menores</p>
            </div>
            <div role="group" aria-labelledby="tamanho-texto" className="flex max-w-full items-center gap-2 rounded-full bg-areia-2 p-1 @max-[15rem]/tamanho:gap-1">
              <BotaoTamanho rotulo="Diminuir o texto" desativado={tamanho <= menor} onClick={() => alterarTamanho(-1)}>
                <span aria-hidden className="text-base">A−</span>
              </BotaoTamanho>
              <output aria-live="polite" aria-label={`Texto em ${tamanho}%`} className="min-w-16 text-center text-xl font-bold tabular-nums @max-[15rem]/tamanho:min-w-0 @max-[15rem]/tamanho:text-lg">
                {tamanho}%
              </output>
              <BotaoTamanho rotulo="Aumentar o texto" desativado={tamanho >= maior} onClick={() => alterarTamanho(1)}>
                <span aria-hidden className="text-xl">A+</span>
              </BotaoTamanho>
            </div>
          </Cartao>

          <Cartao as="ul" espaco="nenhum" aria-label="Outros ajustes de leitura" className="divide-y divide-borda overflow-hidden">
            {OPCOES.map(({ chave, titulo, detalhe, icone: Icone }) => (
              <li key={chave} className="px-5 py-2.5">
                <Interruptor
                  marcado={preferencias[chave]}
                  onChange={(v) => {
                    acoes.definirLeitura({ [chave]: v });
                    avisar(`${titulo} ${v ? 'ativado' : 'desativado'}.`, { tipo: 'info' });
                  }}
                >
                  <span className="flex items-center gap-3.5">
                    <Icone aria-hidden size={20} className="flex-none text-mar-forte" />
                    <span className="flex min-w-0 [overflow-wrap:anywhere] flex-col">
                      <strong>{titulo}</strong>
                      <span className="text-sm text-tinta-2">{detalhe}</span>
                    </span>
                  </span>
                </Interruptor>
              </li>
            ))}
          </Cartao>

          <div className="flex flex-wrap items-center gap-3">
            <Botao variante="secundario" onClick={restaurar} disabled={!leituraAlterada(preferencias)}>
              <RotateCcw aria-hidden size={18} /> Voltar ao normal
            </Botao>
            <p className="text-sm text-tinta-2">Fica salvo neste aparelho e vale para todas as telas.</p>
          </div>
        </div>

        <Cartao as="aside" aria-labelledby="exemplo-leitura" className="flex flex-col gap-3 lg:sticky lg:top-24">
          <h2 id="exemplo-leitura" className="text-lg">Veja como fica</h2>
          <p>
            Separe <strong>4 litros de água por pessoa, por dia</strong>. Guarde a mochila perto da porta, num lugar alto e fácil de pegar.
          </p>
          <p>
            Com a água subindo, não entre na rua alagada.{' '}
            <a href={href('guias/enchente')} className="font-bold text-mar-forte">Ler o guia de enchente</a>
          </p>
          <div className="flex items-center gap-3 rounded-md bg-mar-suave p-3 text-sm text-tinta-2">
            <Mascote pose="guia" tamanho={56} />
            <p className="min-w-0 [overflow-wrap:anywhere]">
              Nos guias e na emergência, o botão <strong className="text-tinta">Ouvir</strong> lê o texto em voz alta.
            </p>
          </div>
        </Cartao>
      </div>
    </ModeloPagina>
  );
}
