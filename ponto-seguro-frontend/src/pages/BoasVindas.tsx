import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Phone, Siren } from 'lucide-react';
import { Botao } from '../components/atoms/Botao';
import { Mascote } from '../components/atoms/Mascote';
import { BlocoPergunta } from '../components/molecules/BlocoPergunta';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { ChipEscolha } from '../components/molecules/ChipEscolha';
import { Contador } from '../components/molecules/Contador';
import { Progresso } from '../components/molecules/Progresso';
import { Segmentado } from '../components/molecules/Segmentado';
import { PerguntaEndereco, type CampoEndereco } from '../components/organisms/PerguntaEndereco';
import { familiaExemplo } from '../data/exemplo';
import { useEnderecoPorCep } from '../hooks/useEnderecoPorCep';
import { NOME_MEMBRO, ORDEM_MEMBROS } from '../lib/format';
import { perguntaAreaDeRisco, regiaoDaUf, soDigitos } from '../lib/local';
import { minimoDePessoas } from '../lib/plano';
import { href, irPara } from '../lib/router';
import { atualizar, pedirArmazenamentoFixo } from '../lib/store';
import { avisar } from '../lib/toast';
import type { MembroTipo, Perfil } from '../lib/types';

const AREA_RISCO = [
  { valor: 'sim', rotulo: 'Sim' },
  { valor: 'nao', rotulo: 'Não' },
  { valor: 'nao-sei', rotulo: 'Não sei' },
] as const;

/** Bicho de estimação tem pergunta própria: não é uma pessoa da casa. */
const MEMBROS_PESSOAS = ORDEM_MEMBROS.filter((t) => t !== 'pet');

const TOTAL_ETAPAS = 3;
type Etapa = 0 | 1 | 2;

const FALA_ETAPA: Record<Etapa, string> = {
  0: 'Oi! Eu sou a Capi. Vamos preparar sua casa? São 3 perguntas. Primeiro: onde você mora? Digite o seu CEP. Não precisa de cadastro: fica salvo só neste aparelho.',
  1: 'Quantas pessoas moram na casa, contando você? Se tiver alguém que precisa de cuidado especial, como idoso, criança ou bebê, toque no nome. Depois diga se tem bicho de estimação.',
  2: 'Última pergunta: a casa fica num lugar de risco, perto de rio, morro ou rua que já alagou? Se não souber, tudo bem. Escolha "Não sei".',
};

export function BoasVindas({ perfilAtual }: { perfilAtual?: Perfil | null }) {
  const editando = Boolean(perfilAtual);
  const local = useEnderecoPorCep(perfilAtual?.endereco);
  const [etapa, setEtapa] = useState<Etapa>(0);
  const [pessoas, setPessoas] = useState(perfilAtual?.pessoas ?? 1);
  const [membros, setMembros] = useState<Partial<Record<MembroTipo, number>>>(perfilAtual?.membros ?? {});
  // Para quem está começando, nada vem marcado: a pessoa precisa pensar na resposta.
  const [areaDeRisco, setAreaDeRisco] = useState<Perfil['areaDeRisco'] | null>(perfilAtual?.areaDeRisco ?? null);
  const [erro, setErro] = useState('');
  const [campoErro, setCampoErro] = useState<CampoEndereco | null>(null);
  const [erroRisco, setErroRisco] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const tituloEtapa = useRef<HTMLHeadingElement>(null);
  const primeiraEtapa = useRef(true);

  // Leva o foco para o campo com erro, para quem usa teclado ou leitor de tela.
  useEffect(() => {
    if (campoErro) document.getElementById(campoErro)?.focus();
  }, [campoErro, tentativa]);

  // A cada etapa nova, o foco vai para o título dela e a tela volta ao topo.
  useEffect(() => {
    if (primeiraEtapa.current) {
      primeiraEtapa.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    tituloEtapa.current?.focus();
  }, [etapa]);

  // Quando a pessoa corrige o campo, o aviso de erro sai.
  const { cidade, uf } = local.endereco;
  const regiao = regiaoDaUf(uf.trim().toUpperCase());
  const invalido: CampoEndereco | null =
    campoErro === 'cidade' && cidade.trim() ? (regiao ? null : 'uf') : campoErro === 'uf' && regiao ? null : campoErro;

  useEffect(() => {
    document.title = editando ? 'Mudar respostas · Ponto Seguro' : 'Ponto Seguro · Prepare sua família';
  }, [editando]);

  const minimo = minimoDePessoas(membros);

  const mudarMembros = (novo: Partial<Record<MembroTipo, number>>) => {
    setMembros(novo);
    // O total nunca fica menor que as pessoas marcadas.
    setPessoas((p) => Math.max(p, minimoDePessoas(novo)));
  };

  const alternarMembro = (tipo: MembroTipo) => {
    const novo = { ...membros };
    if (novo[tipo]) delete novo[tipo];
    else novo[tipo] = 1;
    mudarMembros(novo);
  };

  /** Confere o endereço. Se faltar algo, mostra o erro e devolve false. */
  const enderecoOk = (): boolean => {
    const { endereco, busca, manual } = local;
    if (endereco.cidade.trim() && regiaoDaUf(endereco.uf.trim().toUpperCase())) {
      setCampoErro(null);
      return true;
    }
    setErro(manual || busca !== 'achou' ? 'Escreva a cidade e escolha o estado para continuar.' : 'Digite seu CEP para continuar.');
    if (!manual && busca !== 'buscando') local.abrirManual();
    setCampoErro(!endereco.cidade.trim() ? 'cidade' : 'uf');
    setTentativa((n) => n + 1);
    return false;
  };

  const salvar = () => {
    if (!enderecoOk()) {
      if (!editando) setEtapa(0);
      return;
    }
    if (!areaDeRisco) {
      setErroRisco(true);
      return;
    }
    const { endereco } = local;
    const ufFinal = endereco.uf.trim().toUpperCase();
    const perfil: Perfil = {
      endereco: { ...endereco, cep: soDigitos(local.cep), uf: ufFinal, cidade: endereco.cidade.trim(), bairro: endereco.bairro.trim() },
      regiao: regiaoDaUf(ufFinal)!,
      pessoas: Math.max(pessoas, minimo),
      membros,
      areaDeRisco,
      criadoEm: perfilAtual?.criadoEm ?? new Date().toISOString(),
    };
    atualizar((estado) => ({ ...estado, perfil }));
    void pedirArmazenamentoFixo();
    if (editando) {
      avisar('Respostas salvas. O plano foi atualizado.');
      irPara('inicio');
    } else {
      irPara('pronto');
    }
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (editando || etapa === 2) {
      salvar();
      return;
    }
    if (etapa === 0 && !enderecoOk()) return;
    if (local.busca === 'buscando') return;
    setEtapa((etapa + 1) as Etapa);
  };

  const usarExemplo = () => {
    atualizar((e) => ({ ...familiaExemplo(), preferencias: e.preferencias }));
    avisar('Família de exemplo carregada. Todos os dados são fictícios.', { tipo: 'info' });
    irPara('inicio');
  };

  const mostrar = (e: Etapa) => editando || etapa === e;

  const blocoCasa = (
    <BlocoPergunta numero={2} titulo="Quem mora na casa?">
      <Contador id="pessoas" valor={pessoas} min={minimo} max={20} rotulo="Pessoas, contando você" onChange={setPessoas} />
      <p className="text-tinta-2">
        Tem alguém que precisa de cuidado especial? Toque em quem tiver. <span className="text-tinta-3">(opcional)</span>
      </p>
      <ul className="flex flex-wrap gap-2">
        {MEMBROS_PESSOAS.map((tipo) => (
          <li key={tipo}>
            <ChipEscolha marcado={Boolean(membros[tipo])} onClick={() => alternarMembro(tipo)}>
              {NOME_MEMBRO[tipo].singular}
            </ChipEscolha>
          </li>
        ))}
      </ul>
      {MEMBROS_PESSOAS.some((t) => membros[t]) && (
        <div className="flex flex-col gap-3 rounded-md bg-areia-2/60 p-3">
          {MEMBROS_PESSOAS.filter((t) => membros[t]).map((tipo) => (
            <Contador
              key={tipo}
              id={`membro-${tipo}`}
              valor={membros[tipo] ?? 1}
              min={1}
              max={20}
              rotulo={`${NOME_MEMBRO[tipo].plural} (${NOME_MEMBRO[tipo].ajuda})`}
              unidade={[NOME_MEMBRO[tipo].singular.toLowerCase(), NOME_MEMBRO[tipo].plural.toLowerCase()]}
              onChange={(n) => mudarMembros({ ...membros, [tipo]: n })}
            />
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2 border-t border-borda/70 pt-3.5">
        <p aria-hidden className="font-bold">Tem bicho de estimação em casa?</p>
        <Segmentado
          nome="pet"
          rotulo="Tem bicho de estimação em casa?"
          opcoes={[{ valor: 'sim', rotulo: 'Sim' }, { valor: 'nao', rotulo: 'Não' }]}
          valor={membros.pet ? 'sim' : 'nao'}
          onChange={(v) => {
            const novo = { ...membros };
            if (v === 'sim') novo.pet = 1;
            else delete novo.pet;
            setMembros(novo);
          }}
        />
      </div>
    </BlocoPergunta>
  );

  const blocoRisco = (
    <BlocoPergunta numero={3} titulo={perguntaAreaDeRisco(regiao)}>
      <Segmentado
        nome="risco"
        rotulo="Área de risco"
        opcoes={[...AREA_RISCO]}
        valor={areaDeRisco ?? ('' as Perfil['areaDeRisco'])}
        onChange={(v) => {
          setAreaDeRisco(v);
          setErroRisco(false);
        }}
      />
      {areaDeRisco === 'nao-sei' && (
        <p className="text-tinta-2">Tudo bem. O primeiro passo do seu plano vai ser ligar 199 e perguntar à Defesa Civil.</p>
      )}
      {erroRisco && (
        <p role="alert" className="rounded-md bg-perigo-suave px-4 py-3 font-bold text-perigo-forte">
          Escolha uma resposta. Se não souber, toque em "Não sei".
        </p>
      )}
    </BlocoPergunta>
  );

  return (
    <form onSubmit={enviar} noValidate className="mx-auto flex max-w-xl flex-col gap-5 pt-2">
      {!editando && (
        <aside aria-label="Em perigo agora" className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md bg-perigo-suave px-4 py-2.5 text-sm text-perigo-forte">
          <Siren aria-hidden size={18} className="flex-none" />
          <strong>Em perigo agora?</strong>
          <a href="tel:193" className="inline-flex min-h-8 items-center gap-1 font-bold underline">
            <Phone aria-hidden size={14} /> Ligar 193
          </a>
          <a href={href('emergencia')} className="inline-flex min-h-8 items-center font-bold underline">Abrir a Emergência</a>
        </aside>
      )}

      {editando ? (
        <h1 tabIndex={-1} className="text-3xl outline-none">Mudar respostas</h1>
      ) : (
        <>
          {etapa === 0 ? (
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <Mascote pose="oi" tamanho={96} />
              <div className="flex flex-col gap-1.5">
                <p className="font-bold text-mar-forte">Oi! Eu sou a Capi</p>
                <h1 tabIndex={-1} className="text-[clamp(1.6rem,5vw,2rem)] outline-none">Vamos preparar sua casa?</h1>
                <p className="text-lg text-tinta-2">Responda 3 perguntas e receba o plano da sua família, antes que o perigo chegue.</p>
              </div>
            </div>
          ) : (
            <h1 className="sr-only">Vamos preparar sua casa?</h1>
          )}
          <div className="flex flex-col gap-3">
            <Progresso valor={Math.round(((etapa + 1) / TOTAL_ETAPAS) * 100)} rotulo={`Pergunta ${etapa + 1} de ${TOTAL_ETAPAS}`} />
            <div className="flex items-center justify-between gap-2">
              <h2 ref={tituloEtapa} tabIndex={-1} className="sr-only">
                Pergunta {etapa + 1} de {TOTAL_ETAPAS}
              </h2>
              <BotaoOuvir key={etapa} texto={FALA_ETAPA[etapa]} />
            </div>
          </div>
        </>
      )}

      {mostrar(0) && <PerguntaEndereco estado={local} invalido={invalido} erroId="erro-endereco" />}
      {erro && invalido && (
        <p id="erro-endereco" role="alert" className="rounded-md bg-perigo-suave px-4 py-3 font-bold text-perigo-forte">
          {erro}
        </p>
      )}
      {mostrar(1) && blocoCasa}
      {mostrar(2) && blocoRisco}

      {(editando || etapa === 0) && (
        <p className="flex items-start gap-2.5 text-tinta-2">
          <Lock aria-hidden size={18} className="mt-0.5 flex-none text-mar" />
          <span>
            <strong className="text-tinta">Sem cadastro e sem senha.</strong> Fica salvo só neste aparelho. Ninguém mais vê.{' '}
            <a href={href('privacidade')} className="font-bold text-mar-forte underline">
              Ler Política de Privacidade
            </a>
            .
          </span>
        </p>
      )}

      <div className="flex flex-col gap-2.5">
        {editando ? (
          <>
            <Botao type="submit" tamanho="grande" disabled={local.busca === 'buscando'}>
              Salvar respostas <Check aria-hidden size={20} />
            </Botao>
            <Botao variante="fantasma" onClick={() => irPara('inicio')}>Cancelar</Botao>
          </>
        ) : (
          <>
            <div className="flex gap-2.5">
              {etapa > 0 && (
                <Botao variante="secundario" tamanho="grande" onClick={() => setEtapa((etapa - 1) as Etapa)}>
                  <ArrowLeft aria-hidden size={20} /> Voltar
                </Botao>
              )}
              <Botao type="submit" tamanho="grande" className="flex-1" disabled={local.busca === 'buscando'}>
                {etapa === 2 ? (
                  <>Criar meu plano <Check aria-hidden size={20} /></>
                ) : (
                  <>Continuar <ArrowRight aria-hidden size={20} /></>
                )}
              </Botao>
            </div>
            {etapa === 0 && (
              <div className="flex flex-col items-center gap-1 pt-2 text-center">
                <Botao variante="fantasma" onClick={usarExemplo}>Ver com uma família de exemplo</Botao>
                <p className="text-sm text-tinta-3">Só para conhecer o app. A família e a cidade são inventadas.</p>
              </div>
            )}
          </>
        )}
      </div>

      {!editando && etapa === 0 && (
        <p className="text-center text-sm text-tinta-3">
          Está na rua ou no carro? <a href={href('fora')} className="font-bold text-mar-forte underline">Veja o que fazer fora de casa</a>. Este app não
          substitui médico, posto de saúde nem Defesa Civil.
        </p>
      )}
    </form>
  );
}
