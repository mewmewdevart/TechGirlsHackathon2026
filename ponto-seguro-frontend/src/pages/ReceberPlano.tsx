import { ArrowRight, Check, Lock, MapPin, Users, X } from 'lucide-react';
import { Botao, LinkBotao } from '../components/atoms/Botao';
import { Fala } from '../components/molecules/Fala';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { decodificarFicha, perfilDaFicha } from '../lib/acs';
import { NOME_MEMBRO, ORDEM_MEMBROS } from '../lib/format';
import { enderecoCurto } from '../lib/local';
import { href, irPara } from '../lib/router';
import { atualizar, pedirArmazenamentoFixo } from '../lib/store';
import { avisar } from '../lib/toast';
import type { Perfil } from '../lib/types';

const AREA: Record<Perfil['areaDeRisco'], string> = {
  sim: 'A casa fica em área de risco',
  nao: 'A casa não fica em área de risco',
  'nao-sei': 'Ainda não se sabe se a casa fica em área de risco',
};

/** Abre pelo QR Code ou link que o agente de saúde passou. Mostra o que veio e só salva se a pessoa pedir. */
export function ReceberPlano({ codigo, perfilAtual }: { codigo: string; perfilAtual: Perfil | null }) {
  const ficha = decodificarFicha(codigo);

  if (!ficha) {
    return (
      <ModeloPagina titulo="Este link não abriu" subtitulo="O código do plano está incompleto ou foi copiado errado.">
        <Fala pose="pensando" tamanho={64} titulo="Vamos tentar de novo?">
          Peça ao agente de saúde para mostrar o QR Code outra vez. Ou responda você mesmo as 3 perguntas: leva 1 minuto.
        </Fala>
        <LinkBotao href={href('inicio')} className="w-fit">
          Criar meu plano <ArrowRight aria-hidden size={18} />
        </LinkBotao>
      </ModeloPagina>
    );
  }

  const quem = ORDEM_MEMBROS.filter((t) => ficha.membros[t]).map((t) => {
    const n = ficha.membros[t] ?? 1;
    return `${n} ${(n === 1 ? NOME_MEMBRO[t].singular : NOME_MEMBRO[t].plural).toLowerCase()}`;
  });

  const salvar = () => {
    const perfil = perfilDaFicha(ficha, perfilAtual?.criadoEm);
    // Troca só as respostas da casa: contatos, mochila e passos feitos continuam.
    atualizar((e) => ({ ...e, perfil }));
    void pedirArmazenamentoFixo();
    if (perfilAtual) {
      avisar('Plano da casa atualizado com as respostas do agente de saúde.');
      irPara('inicio');
    } else {
      irPara('pronto');
    }
  };

  return (
    <ModeloPagina titulo="O plano da sua casa chegou" subtitulo="O agente comunitário de saúde respondeu as perguntas com você. Confira e salve.">
      <Fala pose="coracao" tamanho={72} titulo="Confira se está certo:">
        Se algo estiver errado, salve assim mesmo e toque em “Mudar respostas” depois.
      </Fala>

      <ul className="flex max-w-xl flex-col gap-2.5 rounded-cartao border border-borda/80 bg-white p-5 shadow-cartao">
        <li className="flex items-start gap-2.5">
          <MapPin aria-hidden size={20} className="mt-0.5 flex-none text-mar" />
          <strong>{enderecoCurto(ficha.endereco)}</strong>
        </li>
        <li className="flex items-start gap-2.5">
          <Users aria-hidden size={20} className="mt-0.5 flex-none text-mar" />
          <span>
            <strong>
              {ficha.pessoas} {ficha.pessoas === 1 ? 'pessoa' : 'pessoas'} na casa
            </strong>
            {quem.length > 0 && <span className="block text-tinta-2">{quem.join(', ')}</span>}
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <Check aria-hidden size={20} className="mt-0.5 flex-none text-mar" />
          <span>{AREA[ficha.areaDeRisco]}</span>
        </li>
      </ul>

      {perfilAtual && (
        <p className="max-w-xl rounded-md bg-alerta-suave px-4 py-3 text-tinta">
          Este aparelho já tem o plano de <strong>{enderecoCurto(perfilAtual.endereco)}</strong>. Salvar troca as respostas da casa. Os contatos, a
          mochila e os passos que você já fez continuam.
        </p>
      )}

      <div className="flex max-w-xl flex-col gap-2.5">
        <Botao tamanho="grande" onClick={salvar}>
          Salvar o plano neste aparelho <Check aria-hidden size={20} />
        </Botao>
        <LinkBotao href={href('inicio')} variante="fantasma">
          <X aria-hidden size={18} /> Agora não
        </LinkBotao>
      </div>

      <p className="flex max-w-xl items-start gap-2.5 text-tinta-2">
        <Lock aria-hidden size={18} className="mt-0.5 flex-none text-mar" />
        <span>
          <strong className="text-tinta">Sem cadastro e sem senha.</strong> O plano fica salvo só neste aparelho. O link não tem nome nem telefone.{' '}
          <a href={href('privacidade')} className="font-bold text-mar-forte underline">Ler Política de Privacidade</a>.
        </span>
      </p>
    </ModeloPagina>
  );
}
