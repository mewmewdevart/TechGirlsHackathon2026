import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Check, Copy, Lock, Pencil, Printer, Share2, UserPlus } from 'lucide-react';
import { Botao } from '../components/atoms/Botao';
import { QrCode } from '../components/atoms/QrCode';
import { Selo } from '../components/atoms/Selo';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { Fala } from '../components/molecules/Fala';
import { CartaoSinalSaude } from '../components/organisms/CartaoSinalSaude';
import { PerguntaAreaDeRisco } from '../components/organisms/PerguntaAreaDeRisco';
import { PerguntaCasa } from '../components/organisms/PerguntaCasa';
import { PerguntaEndereco, type CampoEndereco } from '../components/organisms/PerguntaEndereco';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { ALERTAS_POR_MEMBRO, sinaisOrdenados } from '../data/sinaisSaude';
import { useEnderecoPorCep } from '../hooks/useEnderecoPorCep';
import { codificarFicha, linkDaFicha, perfilDaFicha, prioridadeVisita, ROTULO_PRIORIDADE, type FichaFamilia } from '../lib/acs';
import { NOME_MEMBRO, ORDEM_MEMBROS } from '../lib/format';
import { enderecoCurto, localDoPerfil, regiaoDaUf, soDigitos } from '../lib/local';
import { gerarKit, gerarTarefas, minimoDePessoas, riscosDoMunicipio, riscosOrdenados } from '../lib/plano';
import { href } from '../lib/router';
import { avisar } from '../lib/toast';
import type { MembroTipo, Perfil } from '../lib/types';

/** Quantos passos e sinais entram na ficha: o bastante para uma folha só. */
const PASSOS_NA_FICHA = 5;
const SINAIS_NA_FICHA = 3;

const TOM_PRIORIDADE = { alta: 'perigo', media: 'semana', comum: 'mar' } as const;

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 break-inside-avoid">
      <h3 className="text-sm font-bold tracking-wide text-mar-forte uppercase">{titulo}</h3>
      {children}
    </section>
  );
}

function Ficha({ ficha, onEditar, onNova }: { ficha: FichaFamilia; onEditar: () => void; onNova: () => void }) {
  const titulo = useRef<HTMLHeadingElement>(null);
  const perfil = perfilDaFicha(ficha);
  const municipio = localDoPerfil(perfil);
  const prioridade = prioridadeVisita(ficha);
  const riscos = riscosOrdenados(municipio).filter((r) => r.nivel !== 'baixo').slice(0, 3);
  const passos = gerarTarefas(perfil, municipio).slice(0, PASSOS_NA_FICHA);
  const kit = gerarKit(perfil, municipio);
  const sinais = sinaisOrdenados(riscosDoMunicipio(municipio)).daRegiao.slice(0, SINAIS_NA_FICHA);
  const especiais = ORDEM_MEMBROS.filter((t) => t !== 'pet' && ficha.membros[t] && ALERTAS_POR_MEMBRO[t]);
  const link = linkDaFicha(codificarFicha(ficha));
  const lugar = enderecoCurto(ficha.endereco);
  const quem = ORDEM_MEMBROS.filter((t) => ficha.membros[t]).map((t) => {
    const n = ficha.membros[t] ?? 1;
    return `${n} ${(n === 1 ? NOME_MEMBRO[t].singular : NOME_MEMBRO[t].plural).toLowerCase()}`;
  });

  useEffect(() => {
    titulo.current?.focus();
  }, []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(link);
      avisar('Link copiado. Mande para a família por mensagem.');
    } catch {
      avisar('Não deu para copiar. Mostre o QR Code para a família.', { tipo: 'info' });
    }
  };

  const mensagem = `Plano de emergência da sua casa, montado pelo agente de saúde no Ponto Seguro. Abra no celular: ${link}`;
  const compartilhar = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Plano da sua casa · Ponto Seguro', text: mensagem });
      } catch {
        // A pessoa fechou a janela de compartilhar: nada a fazer.
      }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-5">
      <article aria-labelledby="ficha-titulo" className="flex flex-col gap-5 rounded-cartao border-2 border-mar-borda bg-white p-5 shadow-cartao sm:p-6 print:border-0 print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5">
            <p className="text-sm font-bold text-tinta-3">Ficha de preparo da família · Agente Comunitário de Saúde</p>
            <h2 id="ficha-titulo" ref={titulo} tabIndex={-1} className="text-2xl outline-none">{lugar}</h2>
            <p className="text-tinta-2">
              {ficha.pessoas} {ficha.pessoas === 1 ? 'pessoa' : 'pessoas'}
              {quem.length > 0 && ` · ${quem.join(', ')}`}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Selo tom={TOM_PRIORIDADE[prioridade.nivel]} className="text-sm [print-color-adjust:exact]">{ROTULO_PRIORIDADE[prioridade.nivel]} na visita</Selo>
              {ficha.areaDeRisco === 'sim' && <Selo tom="atrasado">Área de risco</Selo>}
            </div>
            {prioridade.motivos.length > 0 && <p className="text-sm text-tinta-2">Por quê: {prioridade.motivos.join('; ')}.</p>}
          </div>
          <figure className="flex flex-none flex-col items-center gap-1.5">
            <QrCode valor={link} tamanho={148} rotulo="QR Code que abre o plano desta casa no celular da família" />
            <figcaption className="max-w-40 text-center text-xs text-tinta-2">Aponte a câmera do celular para abrir o plano da casa</figcaption>
          </figure>
        </header>

        <div className="grid gap-5 md:grid-cols-2 print:grid-cols-2">
          <Bloco titulo="Riscos da região">
            <ul className="flex flex-col gap-1.5">
              {riscos.map((r) => (
                <li key={r.risco} className="text-tinta-2">
                  <strong className="text-tinta">{r.resumo}</strong> <span className="text-sm">({r.epoca})</span>
                </li>
              ))}
            </ul>
          </Bloco>
          <Bloco titulo="Primeiros passos da família">
            <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-tinta-2">
              {passos.map((t) => (
                <li key={t.id}>
                  <strong className="text-tinta">{t.titulo}.</strong> {t.detalhe}
                </li>
              ))}
            </ol>
          </Bloco>
          <Bloco titulo={`Mochila para ${ficha.pessoas} ${ficha.pessoas === 1 ? 'pessoa' : 'pessoas'}`}>
            <ul className="columns-1 gap-4 text-sm text-tinta-2 sm:columns-2">
              {kit.map((i) => (
                <li key={i.id} className="break-inside-avoid py-0.5">
                  ☐ {i.nome}
                  {i.quantidadeTexto && <strong className="text-tinta"> · {i.quantidadeTexto}</strong>}
                </li>
              ))}
            </ul>
          </Bloco>
          {especiais.length > 0 && (
            <Bloco titulo="Atenção com quem precisa de mais cuidado">
              <ul className="flex flex-col gap-1.5">
                {especiais.map((t) => (
                  <li key={t} className="text-tinta-2">
                    <strong className="text-tinta">{NOME_MEMBRO[t].singular}:</strong> {ALERTAS_POR_MEMBRO[t]}
                  </li>
                ))}
              </ul>
            </Bloco>
          )}
        </div>

        {sinais.length > 0 && (
          <Bloco titulo="Depois do desastre: quando procurar a UBS">
            <ul className="flex flex-col gap-3">
              {sinais.map((s) => <CartaoSinalSaude key={s.id} sinal={s} compacto nivel={3} />)}
            </ul>
          </Bloco>
        )}

        <p className="rounded-md bg-areia-2 px-4 py-3 text-sm text-tinta-2 [print-color-adjust:exact]">
          <strong className="text-tinta">Receba os alertas da Defesa Civil:</strong> mande o CEP da casa por SMS para o <strong>40199</strong>. É de
          graça. Dúvidas sobre saúde: <strong>136</strong> (Disque Saúde).
        </p>
      </article>

      <div className="flex flex-wrap gap-2 print:hidden">
        <Botao onClick={() => window.print()}>
          <Printer aria-hidden size={18} /> Imprimir ficha
        </Botao>
        <Botao variante="secundario" onClick={compartilhar}>
          <Share2 aria-hidden size={18} /> Enviar para a família
        </Botao>
        <Botao variante="secundario" onClick={copiar}>
          <Copy aria-hidden size={18} /> Copiar link
        </Botao>
        <BotaoOuvir
          rotulo="Ouvir a ficha"
          texto={() =>
            `Ficha da casa em ${lugar}. ${ROTULO_PRIORIDADE[prioridade.nivel]} na visita. Primeiros passos: ${passos.map((t, i) => `${i + 1}. ${t.titulo}.`).join(' ')}`
          }
        />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-borda/70 pt-4 print:hidden">
        <Botao variante="suave" onClick={onNova}>
          <UserPlus aria-hidden size={18} /> Próxima família
        </Botao>
        <Botao variante="fantasma" onClick={onEditar}>
          <Pencil aria-hidden size={18} /> Mudar respostas
        </Botao>
      </div>
    </div>
  );
}

/**
 * Modo para o Agente Comunitário de Saúde: monta o plano de uma família da área dele, sem cadastro.
 * Nada fica salvo neste aparelho, e o plano do próprio agente não muda.
 */
export function ModoAcs() {
  const [rodada, setRodada] = useState(0);
  return <FormularioAcs key={rodada} onNova={() => setRodada((n) => n + 1)} />;
}

function FormularioAcs({ onNova }: { onNova: () => void }) {
  const local = useEnderecoPorCep();
  const [pessoas, setPessoas] = useState(1);
  const [membros, setMembros] = useState<Partial<Record<MembroTipo, number>>>({});
  const [areaDeRisco, setAreaDeRisco] = useState<Perfil['areaDeRisco'] | null>(null);
  const [ficha, setFicha] = useState<FichaFamilia | null>(null);
  const [erro, setErro] = useState('');
  const [campoErro, setCampoErro] = useState<CampoEndereco | null>(null);
  const [erroRisco, setErroRisco] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (campoErro) document.getElementById(campoErro)?.focus();
  }, [campoErro, tentativa]);

  const minimo = minimoDePessoas(membros);
  const { cidade, uf } = local.endereco;
  const regiao = regiaoDaUf(uf.trim().toUpperCase());

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (local.busca === 'buscando') return;
    if (!cidade.trim() || !regiao) {
      setErro('Escreva a cidade e escolha o estado da família.');
      if (!local.manual) local.abrirManual();
      setCampoErro(!cidade.trim() ? 'cidade' : 'uf');
      setTentativa((n) => n + 1);
      return;
    }
    setCampoErro(null);
    setErro('');
    if (!areaDeRisco) {
      setErroRisco(true);
      return;
    }
    const { endereco } = local;
    setFicha({
      endereco: { cep: soDigitos(local.cep), rua: '', bairro: endereco.bairro.trim(), cidade: cidade.trim(), uf: uf.trim().toUpperCase() },
      pessoas: Math.max(pessoas, minimo),
      membros,
      areaDeRisco,
    });
    window.scrollTo({ top: 0 });
  };

  return (
    <ModeloPagina
      titulo="Modo Agente de Saúde"
      subtitulo="Para agentes comunitários de saúde (ACS): monte o plano de uma família da sua área, imprima a ficha ou passe por QR Code."
      voltar="ajustes"
    >
      {ficha ? (
        <Ficha ficha={ficha} onEditar={() => setFicha(null)} onNova={onNova} />
      ) : (
        <form onSubmit={enviar} noValidate className="flex max-w-2xl flex-col gap-5">
          <Fala pose="prancheta" tamanho={64} titulo="Na visita, em 1 minuto.">
            Responda pela família que você está visitando. O app monta a ficha com os riscos da região, os primeiros passos, a mochila e quando procurar a
            UBS. Funciona sem internet: sem CEP, escreva a cidade.
          </Fala>
          <p className="flex items-start gap-2.5 rounded-md bg-mar-suave px-4 py-3 text-tinta-2">
            <Lock aria-hidden size={18} className="mt-0.5 flex-none text-mar-forte" />
            <span>
              <strong className="text-tinta">Não pede nome, telefone nem número da casa.</strong> Nada fica salvo neste aparelho e o seu próprio plano não
              muda. O QR Code leva só o bairro, quantas pessoas moram na casa e quem precisa de cuidado.
            </span>
          </p>

          <PerguntaEndereco
            estado={local}
            invalido={campoErro}
            erroId="erro-endereco-acs"
            titulo="Onde a família mora?"
            ajudaCep="O CEP mostra a cidade e os riscos da região. Sem internet, escreva a cidade."
          />
          {erro && campoErro && (
            <p id="erro-endereco-acs" role="alert" className="rounded-md bg-perigo-suave px-4 py-3 font-bold text-perigo-forte">
              {erro}
            </p>
          )}
          <PerguntaCasa
            pessoas={pessoas}
            minimo={minimo}
            membros={membros}
            rotuloPessoas="Pessoas que moram na casa"
            perguntaPet="A família tem bicho de estimação?"
            onMudarPessoas={setPessoas}
            onMudarMembros={(novo) => {
              setMembros(novo);
              setPessoas((p) => Math.max(p, minimoDePessoas(novo)));
            }}
          />
          <PerguntaAreaDeRisco
            regiao={regiao}
            valor={areaDeRisco}
            erro={erroRisco}
            onChange={(v) => {
              setAreaDeRisco(v);
              setErroRisco(false);
            }}
          />

          <Botao type="submit" tamanho="grande" disabled={local.busca === 'buscando'}>
            Montar a ficha da família <Check aria-hidden size={20} />
          </Botao>
          <p className="text-sm text-tinta-3">
            A ficha diz o que preparar e quando procurar a UBS. Não substitui a avaliação da equipe de saúde. Veja também{' '}
            <a href={href('saude')} className="font-bold text-mar-forte underline">Quando procurar a UBS</a>.
          </p>
        </form>
      )}
    </ModeloPagina>
  );
}
