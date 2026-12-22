import { useEffect, useRef, type ReactNode } from 'react';
import { Backpack, Copy, HeartPulse, Hospital, ListChecks, MapPinned, MessageSquareText, Pencil, Share2, UserPlus, Users } from 'lucide-react';
import { ALERTAS_POR_MEMBRO } from '../../data/sinaisSaude';
import { ROTULO_PRIORIDADE, type FichaFamilia } from '../../lib/acs';
import { dadosDaFicha } from '../../lib/fichaAcs';
import { NOME_MEMBRO } from '../../lib/format';
import { href } from '../../lib/router';
import { avisar } from '../../lib/toast';
import { Botao } from '../atoms/Botao';
import { Cartao } from '../atoms/Cartao';
import { IconeRedondo } from '../atoms/IconeRedondo';
import { QrCode } from '../atoms/QrCode';
import { Selo } from '../atoms/Selo';
import { CartaoRisco } from '../molecules/CartaoRisco';
import { Instrucao } from '../molecules/Instrucao';
import { LinkLista } from '../molecules/LinkLista';
import { ListaPassos } from '../molecules/ListaPassos';
import { CartaoSinalSaude } from './CartaoSinalSaude';

const TOM_PRIORIDADE = { alta: 'perigo', media: 'semana', comum: 'mar' } as const;
const COR_PRIORIDADE = { alta: 'bg-perigo-suave text-perigo-forte', media: 'bg-alerta-suave text-alerta', comum: 'bg-mar-suave text-mar-forte' } as const;

function Secao({ id, titulo, ajuda, icone, children }: { id: string; titulo: string; ajuda?: ReactNode; icone: ReactNode; children: ReactNode }) {
  return (
    <Cartao as="section" aria-labelledby={id} className="flex flex-col gap-4 break-inside-avoid">
      <div className="flex items-start gap-3">
        <IconeRedondo className="size-10 bg-mar-suave text-mar-forte print:hidden">{icone}</IconeRedondo>
        <div className="min-w-0">
          <h2 id={id} className="text-xl">{titulo}</h2>
          {ajuda && <p className="mt-0.5 text-tinta-2">{ajuda}</p>}
        </div>
      </div>
      {children}
    </Cartao>
  );
}

/** A ficha que o Agente Comunitário de Saúde mostra, imprime e passa para a família. */
export function FichaAcs({ ficha, onEditar, onNova }: { ficha: FichaFamilia; onEditar: () => void; onNova: () => void }) {
  const titulo = useRef<HTMLHeadingElement>(null);
  const { lugar, pessoas, quem, prioridade, riscos, passos, kit, sinais, especiais, link } = dadosDaFicha(ficha);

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

      {/* Resumo da visita: onde, quem e a prioridade. */}
      <Cartao as="section" aria-labelledby="ficha-titulo" className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <IconeRedondo className={`size-14 [print-color-adjust:exact] ${COR_PRIORIDADE[prioridade.nivel]}`}>
          <HeartPulse aria-hidden size={28} />
        </IconeRedondo>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-sm font-bold text-mar-forte">Ficha da família · Agente Comunitário de Saúde</p>
          <h2 id="ficha-titulo" ref={titulo} tabIndex={-1} className="text-2xl outline-none">{lugar}</h2>
          <p className="flex flex-wrap items-center gap-x-2 text-tinta-2">
            <Users aria-hidden size={18} className="flex-none text-mar" />
            <strong className="text-tinta">{pessoas}</strong>
            {quem.length > 0 && <span>· {quem.join(', ')}</span>}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Selo tom={TOM_PRIORIDADE[prioridade.nivel]} className="px-3! py-1! text-sm! [print-color-adjust:exact]">
              {ROTULO_PRIORIDADE[prioridade.nivel]} na visita
            </Selo>
            {ficha.areaDeRisco === 'sim' && <Selo tom="atrasado" className="px-3! py-1! text-sm!">Área de risco</Selo>}
          </div>
          {prioridade.motivos.length > 0 && <p className="text-tinta-2">Por quê: {prioridade.motivos.join('; ')}.</p>}
        </div>
      </Cartao>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] print:block">
        {/* No celular, passar o plano vem logo depois do resumo. No computador, fica ao lado. */}
        <aside aria-label="Passar o plano para a família" className="order-first flex flex-col gap-4 lg:sticky lg:top-24 lg:order-last print:mb-5">
          <Cartao as="section" aria-labelledby="passar-titulo" className="flex flex-col items-center gap-4 text-center break-inside-avoid">
            <div>
              <h2 id="passar-titulo" className="text-xl">Passe o plano para a família</h2>
              <p className="mt-1 text-tinta-2">Aponte a câmera do celular da família para o código. O plano abre pronto, sem cadastro.</p>
            </div>
            <QrCode valor={link} tamanho={176} rotulo="QR Code que abre o plano desta casa no celular da família" />
            <div className="flex w-full flex-col gap-2 print:hidden">
              <Botao onClick={compartilhar}>
                <Share2 aria-hidden size={18} /> Enviar para a família
              </Botao>
              <Botao variante="secundario" onClick={copiar}>
                <Copy aria-hidden size={18} /> Copiar link
              </Botao>
            </div>
          </Cartao>
          <Instrucao>
            <MessageSquareText aria-hidden size={18} className="mr-1.5 inline align-[-3px] text-mar-forte" />
            <strong>Alertas da Defesa Civil:</strong> a família manda o CEP da casa por SMS para o <strong>40199</strong>. É de graça. Dúvidas sobre
            saúde: <strong>136</strong> (Disque Saúde).
          </Instrucao>
          <div className="flex flex-col gap-2 print:hidden">
            <Botao variante="suave" onClick={onNova}>
              <UserPlus aria-hidden size={18} /> Próxima família
            </Botao>
            <Botao variante="fantasma" onClick={onEditar}>
              <Pencil aria-hidden size={18} /> Mudar respostas
            </Botao>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-5">
          {riscos.length > 0 && (
            <Secao id="ficha-riscos" titulo="Riscos da região" ajuda="Do mais provável para o menos provável. Toque para abrir o guia." icone={<MapPinned aria-hidden size={20} />}>
              <ul className="grid gap-3 md:grid-cols-2">
                {riscos.map((r) => <CartaoRisco key={r.risco} risco={r} />)}
              </ul>
            </Secao>
          )}

          <Secao id="ficha-passos" titulo="Primeiros passos da família" ajuda="Um de cada vez, começando pelo primeiro." icone={<ListChecks aria-hidden size={20} />}>
            <ListaPassos passos={passos.map((t) => `${t.titulo}. ${t.detalhe}`)} />
          </Secao>

          {especiais.length > 0 && (
            <Secao id="ficha-cuidado" titulo="Quem precisa de mais cuidado" ajuda="Sinais para ficar de olho depois do desastre." icone={<HeartPulse aria-hidden size={20} />}>
              <ul className="flex flex-col gap-3">
                {especiais.map((t) => (
                  <li key={t} className="rounded-md bg-pessego-suave px-4 py-3 text-tinta-2 [print-color-adjust:exact]">
                    <strong className="text-tinta">{NOME_MEMBRO[t].singular}:</strong> {ALERTAS_POR_MEMBRO[t]}
                  </li>
                ))}
              </ul>
            </Secao>
          )}

          <Secao id="ficha-mochila" titulo={`Mochila para ${pessoas}`} ajuda="Para 3 dias. Os itens “de graça” podem ser separados hoje." icone={<Backpack aria-hidden size={20} />}>
            <ul className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {kit.map((i) => (
                <li key={i.id} className="flex items-start gap-2.5 text-tinta-2">
                  <span aria-hidden className="mt-1 size-4 flex-none rounded border-2 border-borda-forte" />
                  <span className="min-w-0">
                    {i.nome}
                    {i.quantidadeTexto && <strong className="text-tinta"> · {i.quantidadeTexto}</strong>}
                    {i.gratis && <Selo tom="feito" className="ml-1.5 align-middle">de graça</Selo>}
                  </span>
                </li>
              ))}
            </ul>
          </Secao>

          {sinais.length > 0 && (
            <Secao id="ficha-ubs" titulo="Depois do desastre: quando procurar a UBS" icone={<Hospital aria-hidden size={20} />}>
              <ul className="flex flex-col gap-3">
                {sinais.map((s) => <CartaoSinalSaude key={s.id} sinal={s} compacto nivel={3} />)}
              </ul>
              <ul className="print:hidden">
                <LinkLista href={href('saude')} icone={Hospital} titulo="Ver todas as situações" detalhe="Leptospirose, diarreia, calor, frio, fumaça e mais" />
              </ul>
            </Secao>
          )}
        </div>
      </div>

    </div>
  );
}
