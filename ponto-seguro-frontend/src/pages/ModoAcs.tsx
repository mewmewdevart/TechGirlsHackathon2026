import { useEffect, useState, type FormEvent } from 'react';
import { Check, Hospital, Lock, Printer, ShieldCheck } from 'lucide-react';
import { Botao } from '../components/atoms/Botao';
import { Cartao } from '../components/atoms/Cartao';
import { AvisoSaude } from '../components/molecules/AvisoSaude';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { Fala } from '../components/molecules/Fala';
import { LinkLista } from '../components/molecules/LinkLista';
import { ListaPassos } from '../components/molecules/ListaPassos';
import { FichaAcs } from '../components/organisms/FichaAcs';
import { PerguntaAreaDeRisco } from '../components/organisms/PerguntaAreaDeRisco';
import { PerguntaCasa } from '../components/organisms/PerguntaCasa';
import { PerguntaEndereco, type CampoEndereco } from '../components/organisms/PerguntaEndereco';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { useEnderecoPorCep } from '../hooks/useEnderecoPorCep';
import type { FichaFamilia } from '../lib/acs';
import { dadosDaFicha, fichaEmVoz } from '../lib/fichaAcs';
import { regiaoDaUf, soDigitos } from '../lib/local';
import { minimoDePessoas } from '../lib/plano';
import { href } from '../lib/router';
import type { MembroTipo, Perfil } from '../lib/types';

const COMO_FUNCIONA = [
  'Responda junto com a família. Onde mora, quem mora na casa e se a casa fica em área de risco.',
  'Veja a prioridade da visita. A ficha mostra quem precisa de mais cuidado e por quê.',
  'Passe o plano. Por QR Code, por mensagem ou impresso para colar na geladeira.',
];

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

  if (ficha) {
    const { pessoas: quantas } = dadosDaFicha(ficha);
    return (
      <ModeloPagina
        titulo="Ficha da família"
        subtitulo={`Pronta para a visita: ${quantas}. Confira com a família, passe o plano e imprima se precisar.`}
        voltar="ajustes"
        acoes={
          <>
            <BotaoOuvir rotulo="Ouvir a ficha" texto={() => fichaEmVoz(ficha)} />
            <Botao variante="secundario" tamanho="pequeno" onClick={() => window.print()}>
              <Printer aria-hidden size={16} /> Imprimir ficha
            </Botao>
          </>
        }
      >
        <FichaAcs ficha={ficha} onEditar={() => setFicha(null)} onNova={onNova} />
      </ModeloPagina>
    );
  }

  return (
    <ModeloPagina
      titulo="Modo Agente de Saúde"
      subtitulo="Para agentes comunitários de saúde (ACS): monte o plano de uma família da sua área, imprima a ficha ou passe por QR Code."
      voltar="ajustes"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <form onSubmit={enviar} noValidate className="flex min-w-0 flex-col gap-5">
          <Fala pose="prancheta" tamanho={64} titulo="Na visita, em 1 minuto.">
            Responda pela família que você está visitando. Funciona sem internet: sem CEP, escreva a cidade.
          </Fala>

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
          <p className="flex items-start gap-2.5 text-tinta-2">
            <Lock aria-hidden size={18} className="mt-0.5 flex-none text-mar" />
            <span>
              <strong className="text-tinta">Não pede nome, telefone nem número da casa.</strong> Nada fica salvo neste aparelho e o seu próprio plano
              não muda.
            </span>
          </p>
        </form>

        <aside aria-label="Sobre o Modo Agente de Saúde" className="flex flex-col gap-4 lg:sticky lg:top-24">
          <Cartao as="section" aria-labelledby="acs-como" className="flex flex-col gap-4">
            <h2 id="acs-como" className="text-xl">Como funciona a visita</h2>
            <ListaPassos passos={COMO_FUNCIONA} />
          </Cartao>
          <Cartao as="section" aria-labelledby="acs-privacidade" className="flex flex-col gap-2">
            <h2 id="acs-privacidade" className="flex items-center gap-2 text-lg">
              <ShieldCheck aria-hidden size={20} className="flex-none text-mato" /> O que vai no QR Code
            </h2>
            <p className="text-tinta-2">
              O bairro, a cidade, o estado, o CEP (se tiver), quantas pessoas moram na casa, quem precisa de cuidado e se a casa fica em área de risco. Nada de nome, telefone ou número da casa.{' '}
              <a href={href('privacidade')} className="font-bold text-mar-forte underline">Ler a Política de Privacidade</a>.
            </p>
          </Cartao>
          <ul>
            <LinkLista href={href('saude')} icone={Hospital} titulo="Quando procurar a UBS" detalhe="Os sinais que pedem posto de saúde, UPA ou 192" />
          </ul>
        </aside>
      </div>

      <AvisoSaude compacto />
    </ModeloPagina>
  );
}
