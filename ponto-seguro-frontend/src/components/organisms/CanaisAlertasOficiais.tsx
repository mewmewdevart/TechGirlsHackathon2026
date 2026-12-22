import { ExternalLink, MessageCircle, MessageSquare, Send } from 'lucide-react';
import { ALERTAS_DEFESA_CIVIL, canaisDefesaCivilPorUf, linkSmsDefesaCivil } from '../../data/defesaCivil';
import { soDigitos } from '../../lib/local';
import { LinkBotao } from '../atoms/Botao';
import { Cartao } from '../atoms/Cartao';

type Props = {
  cep?: string;
  uf?: string;
  compacto?: boolean;
};

export function CanaisAlertasOficiais({ cep, uf, compacto = false }: Props) {
  const { titulo, sms } = ALERTAS_DEFESA_CIVIL;
  const regional = canaisDefesaCivilPorUf(uf);
  const cepLimpo = soDigitos(cep ?? '');
  const smsHref = linkSmsDefesaCivil(cep);

  if (compacto) {
    return (
      <div className="flex flex-col gap-2.5 border-t border-borda pt-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold tracking-wide text-tinta-2 uppercase">
            Canais oficiais — {regional.orgaoCurto}
          </p>
          <a
            href={regional.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center gap-1 px-1 text-xs font-bold text-mar-forte underline hover:text-mar"
          >
            Portal <ExternalLink aria-hidden size={12} />
          </a>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a
            href={smsHref}
            className="flex items-center justify-between gap-2 rounded-md bg-mar-suave px-3 py-2 text-mar-forte no-underline transition hover:bg-mar-borda/50"
          >
            <span className="flex items-center gap-2 font-bold">
              <MessageSquare aria-hidden size={16} className="flex-none" />
              <span>SMS {sms.numero}</span>
            </span>
            <span className="text-xs font-medium text-tinta-2">
              {cepLimpo.length === 8 ? `Enviar CEP ${cep}` : 'Enviar seu CEP'}
            </span>
          </a>
          <a
            href={regional.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-md bg-mato-suave px-3 py-2 font-bold text-mato no-underline transition hover:brightness-95"
          >
            <span className="flex items-center gap-2">
              <MessageCircle aria-hidden size={16} className="flex-none" />
              <span>{regional.whatsapp.rotuloCurto}</span>
            </span>
            <ExternalLink aria-hidden size={14} className="flex-none" />
          </a>
        </div>
        <p className="text-xs text-tinta-3">
          Emergência: <a href="tel:193" className="font-bold text-tinta underline">193</a> (Bombeiros) ·{' '}
          <a href="tel:199" className="font-bold text-tinta underline">199</a> (Defesa Civil).
        </p>
      </div>
    );
  }

  return (
    <section aria-labelledby="canais-alertas-titulo" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="canais-alertas-titulo" className="text-xl">{titulo}</h2>
          <a
            href={regional.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-bold text-mar-forte underline hover:text-mar"
          >
            {regional.portalNome} <ExternalLink aria-hidden size={14} />
          </a>
        </div>
        <p className="text-tinta-2">{regional.descricao}</p>
      </div>

      {/* Sem cartão de telefones: esta versão só aparece na Emergência, que já tem 193 e 199 em botões grandes. */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Cartao as="article" className="flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-mar-forte">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-mar-suave">
                <MessageSquare aria-hidden size={18} />
              </span>
              <h3 className="text-lg text-tinta">{sms.titulo}</h3>
            </div>
            <p className="text-sm text-tinta-2">{sms.subtitulo}</p>
            <p className="text-xs text-tinta-3">{sms.rotulo}</p>
            <strong className="text-3xl tracking-tight text-mar-forte tabular-nums">{sms.numero}</strong>
          </div>
          <LinkBotao href={smsHref} variante="suave" tamanho="pequeno" className="w-full">
            <Send aria-hidden size={16} />
            {cepLimpo.length === 8 ? `Enviar CEP ${cep}` : 'Enviar SMS grátis'}
          </LinkBotao>
        </Cartao>

        <Cartao as="article" className="flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-mato">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-mato-suave">
                <MessageCircle aria-hidden size={18} />
              </span>
              <h3 className="text-lg text-tinta">WhatsApp</h3>
            </div>
            <p className="text-sm text-tinta-2">{regional.whatsapp.descricao}</p>
          </div>
          <LinkBotao href={regional.whatsapp.url} target="_blank" rel="noopener noreferrer" variante="sucesso" tamanho="pequeno" className="w-full">
            {regional.whatsapp.rotuloBotao}
            <ExternalLink aria-hidden size={15} />
          </LinkBotao>
        </Cartao>
      </div>
    </section>
  );
}
