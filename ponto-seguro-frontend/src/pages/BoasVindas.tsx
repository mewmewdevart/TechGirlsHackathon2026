import { useEffect, useState, type FormEvent } from 'react';
import { Check, Lock } from 'lucide-react';
import { Botao } from '../components/atoms/Botao';
import { Mascote } from '../components/atoms/Mascote';
import { BlocoPergunta } from '../components/molecules/BlocoPergunta';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { ChipEscolha } from '../components/molecules/ChipEscolha';
import { Contador } from '../components/molecules/Contador';
import { Fala } from '../components/molecules/Fala';
import { Segmentado } from '../components/molecules/Segmentado';
import { PerguntaEndereco, type CampoEndereco } from '../components/organisms/PerguntaEndereco';
import { familiaExemplo } from '../data/exemplo';
import { useEnderecoPorCep } from '../hooks/useEnderecoPorCep';
import { NOME_MEMBRO, ORDEM_MEMBROS } from '../lib/format';
import { regiaoDaUf, soDigitos } from '../lib/local';
import { href, irPara } from '../lib/router';
import { atualizar, pedirArmazenamentoFixo } from '../lib/store';
import { avisar } from '../lib/toast';
import type { MembroTipo, Perfil } from '../lib/types';

const AREA_RISCO = [
  { valor: 'sim', rotulo: 'Sim' },
  { valor: 'nao', rotulo: 'Não' },
  { valor: 'nao-sei', rotulo: 'Não sei' },
] as const;

export function BoasVindas({ perfilAtual }: { perfilAtual?: Perfil | null }) {
  const editando = Boolean(perfilAtual);
  const local = useEnderecoPorCep(perfilAtual?.endereco);
  const [pessoas, setPessoas] = useState(perfilAtual?.pessoas ?? 1);
  const [membros, setMembros] = useState<Partial<Record<MembroTipo, number>>>(perfilAtual?.membros ?? {});
  const [areaDeRisco, setAreaDeRisco] = useState<Perfil['areaDeRisco']>(perfilAtual?.areaDeRisco ?? 'nao-sei');
  const [erro, setErro] = useState('');
  const [campoErro, setCampoErro] = useState<CampoEndereco | null>(null);
  const [tentativa, setTentativa] = useState(0);

  // Leva o foco para o campo com erro, para quem usa teclado ou leitor de tela.
  useEffect(() => {
    if (campoErro) document.getElementById(campoErro)?.focus();
  }, [campoErro, tentativa]);

  // Quando a pessoa corrige o campo, o aviso de erro sai.
  const { cidade, uf } = local.endereco;
  const ufValida = Boolean(regiaoDaUf(uf.trim().toUpperCase()));
  const invalido: CampoEndereco | null =
    campoErro === 'cidade' && cidade.trim() ? (ufValida ? null : 'uf') : campoErro === 'uf' && ufValida ? null : campoErro;

  useEffect(() => {
    document.title = editando ? 'Mudar respostas · Ponto Seguro' : 'Ponto Seguro · Prepare sua família';
  }, [editando]);

  const alternarMembro = (tipo: MembroTipo) =>
    setMembros((atual) => {
      const novo = { ...atual };
      if (novo[tipo]) delete novo[tipo];
      else novo[tipo] = 1;
      return novo;
    });

  const salvar = (e: FormEvent) => {
    e.preventDefault();
    const { endereco, busca, manual } = local;
    const uf = endereco.uf.trim().toUpperCase();
    const regiao = regiaoDaUf(uf);
    if (!endereco.cidade.trim() || !regiao) {
      setErro(manual || busca !== 'achou' ? 'Escreva a cidade e escolha o estado para continuar.' : 'Digite seu CEP para continuar.');
      if (!manual && busca !== 'buscando') local.abrirManual();
      setCampoErro(!endereco.cidade.trim() ? 'cidade' : 'uf');
      setTentativa((n) => n + 1);
      return;
    }
    setCampoErro(null);
    const perfil: Perfil = {
      endereco: { ...endereco, cep: soDigitos(local.cep), uf, cidade: endereco.cidade.trim(), bairro: endereco.bairro.trim() },
      regiao,
      pessoas,
      membros,
      areaDeRisco,
      criadoEm: perfilAtual?.criadoEm ?? new Date().toISOString(),
    };
    atualizar((estado) => ({ ...estado, perfil }));
    void pedirArmazenamentoFixo();
    avisar(editando ? 'Respostas salvas. O plano foi atualizado.' : 'Pronto! Seu plano ficou salvo neste aparelho.');
    irPara('inicio');
  };

  const usarExemplo = () => {
    atualizar(() => familiaExemplo());
    avisar('Família de exemplo carregada. Todos os dados são fictícios.', { tipo: 'info' });
    irPara('inicio');
  };

  return (
    <form onSubmit={salvar} noValidate className="mx-auto flex max-w-xl flex-col gap-5 pt-2">
      {editando ? (
        <h1 tabIndex={-1} className="text-3xl outline-none">Mudar respostas</h1>
      ) : (
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <Mascote pose="oi" tamanho={104} />
          <div className="flex flex-col gap-1.5">
            <p className="font-bold text-mar-forte">Oi! Eu sou a Capi</p>
            <h1 tabIndex={-1} className="text-[clamp(1.6rem,5vw,2rem)] outline-none">Vamos preparar sua casa?</h1>
            <p className="text-lg text-tinta-2">Responda 3 perguntas. Em 1 minuto você recebe o plano da sua família para enchente, calor, frio e outros perigos.</p>
            <p className="font-bold text-tinta">Os alertas avisam quando o perigo chega. Aqui você prepara a sua família antes.</p>
          </div>
        </div>
      )}
      {!editando && (
        <div className="self-center sm:self-start">
          <BotaoOuvir texto="Oi! Eu sou a Capi. Vamos preparar sua casa? Me diga o seu CEP e quantas pessoas moram com você. Eu monto o plano da sua família. Não precisa de cadastro: fica salvo só neste aparelho." />
        </div>
      )}

      <PerguntaEndereco estado={local} invalido={invalido} erroId="erro-endereco" />

      <BlocoPergunta numero={2} titulo="Quantas pessoas moram na casa?">
        <Contador valor={pessoas} min={1} max={20} rotulo="Pessoas, contando você" onChange={setPessoas} />
        <p className="text-tinta-2">
          Na casa tem alguém que precisa de cuidado especial? <span className="text-tinta-3">(opcional)</span>
        </p>
        <ul className="flex flex-wrap gap-2">
          {ORDEM_MEMBROS.map((tipo) => (
            <li key={tipo}>
              <ChipEscolha marcado={Boolean(membros[tipo])} onClick={() => alternarMembro(tipo)}>
                {NOME_MEMBRO[tipo].singular}
              </ChipEscolha>
            </li>
          ))}
        </ul>
      </BlocoPergunta>

      <BlocoPergunta numero={3} titulo="A casa fica perto de rio, morro ou rua que já alagou?">
        <Segmentado nome="risco" rotulo="Área de risco" opcoes={[...AREA_RISCO]} valor={areaDeRisco} onChange={setAreaDeRisco} />
        {areaDeRisco === 'nao-sei' && <p className="text-tinta-2">Tudo bem. Você pode ligar 199 e perguntar à Defesa Civil. Isso vai estar no seu plano.</p>}
      </BlocoPergunta>

      {erro && invalido && (
        <p id="erro-endereco" role="alert" className="rounded-md bg-perigo-suave px-4 py-3 font-bold text-perigo-forte">
          {erro}
        </p>
      )}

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

      <div className="flex flex-col gap-2.5">
        <Botao type="submit" tamanho="grande" disabled={local.busca === 'buscando'}>
          {editando ? 'Salvar respostas' : 'Criar meu plano'} <Check aria-hidden size={20} />
        </Botao>
        {editando ? (
          <Botao variante="fantasma" onClick={() => irPara('inicio')}>Cancelar</Botao>
        ) : (
          <Botao variante="secundario" onClick={usarExemplo}>Ver com uma família de exemplo</Botao>
        )}
      </div>

      {!editando && (
        <>
          <Fala pose="calma" tamanho={56} titulo="Em perigo agora?">
            <a href="#/emergencia">Abrir a Emergência</a> sem responder nada. Está na rua ou no carro? <a href="#/fora">Veja o que fazer fora de casa</a>.
          </Fala>
          <p className="text-center text-sm text-tinta-3">Este app não substitui médico, posto de saúde nem Defesa Civil.</p>
        </>
      )}
    </form>
  );
}
