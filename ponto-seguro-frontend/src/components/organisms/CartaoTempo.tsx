import { AlertTriangle, Droplets, RefreshCw, Thermometer, Umbrella, WifiOff, Wind } from 'lucide-react';
import { idadeDosDados } from '../../lib/atualizacao';
import { cenaAgora, descreverTempo, type SituacaoClima } from '../../lib/clima';
import { Botao } from '../atoms/Botao';
import { IconeRedondo } from '../atoms/IconeRedondo';
import { IconeTempo } from '../atoms/IconeTempo';
import { Carregando, Osso } from '../atoms/Esqueleto';
import { FundoTempo } from '../atoms/FundoTempo';
import { AvisoDesatualizado } from '../molecules/AvisoDesatualizado';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function dataHora(hora: string): string {
  const [data, hh] = hora.split('T');
  const d = new Date(`${data}T12:00:00`);
  return `${SEMANA[d.getDay()]}, ${d.getDate()} ${MESES[d.getMonth()]} · ${hh?.slice(0, 5) ?? ''}`;
}


type Situacao = SituacaoClima & { recarregar: () => void };

/** Mesmo formato do cartão pronto, para nada pular quando a previsão chegar. */
function TempoCarregando({ local }: { local: string }) {
  return (
    <section aria-labelledby="tempo-titulo">
      <Carregando texto="Carregando a previsão do tempo…">
        <div className="relative h-50 overflow-hidden rounded-cartao bg-areia-3 shadow-cartao sm:h-60">
          <div className="esqueleto absolute inset-0" aria-hidden />
          <div className="relative flex flex-wrap items-start justify-between gap-2 p-4">
            <h2 id="tempo-titulo" className="rounded-full bg-white/85 px-3 py-1 text-sm">Agora em {local}</h2>
            <Osso claro className="h-7 w-32 rounded-full" />
          </div>
        </div>
        <div className="relative mx-3 -mt-10 flex flex-col gap-4 rounded-cartao border border-borda/80 bg-white p-4 shadow-cartao-alto sm:mx-5 sm:p-5">
          <div className="flex items-center gap-4">
            <Osso className="h-15 w-24 rounded-lg" />
            <span className="flex flex-col gap-2">
              <Osso className="h-5 w-28" />
              <Osso className="h-4 w-36" />
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2.5">
                <Osso className="size-10 flex-none rounded-full" />
                <span className="flex flex-col gap-1.5">
                  <Osso className="h-3 w-14" />
                  <Osso className="h-4 w-10" />
                </span>
              </div>
            ))}
          </div>
          <Osso className="h-3 w-40" />
        </div>
      </Carregando>
    </section>
  );
}

function TempoIndisponivel({ s, local }: { s: Situacao; local: string }) {
  return (
    <section aria-labelledby="tempo-titulo" className="relative h-52 overflow-hidden rounded-cartao bg-areia-3 shadow-cartao">
      <FundoTempo cena={{ clima: 'nublado', periodo: 'tarde' }} />
      <div className="relative flex h-full flex-col items-start gap-2 p-5">
        <h2 id="tempo-titulo" className="rounded-full bg-white/85 px-3 py-1 text-sm">Tempo em {local}</h2>
        <p className="inline-flex items-center gap-2 rounded-md bg-white/90 px-3 py-2 text-sm">
          {s.estado === 'offline' ? <WifiOff aria-hidden size={16} /> : <AlertTriangle aria-hidden size={16} />}
          {s.estado === 'offline' ? 'Sem internet. Seu plano funciona normalmente.' : 'Não deu para buscar a previsão agora.'}
        </p>
        <Botao variante="claro" tamanho="pequeno" onClick={s.recarregar}>
          <RefreshCw aria-hidden size={16} /> Tentar de novo
        </Botao>
      </div>
    </section>
  );
}

const DETALHE_COR = {
  sensacao: 'bg-pessego-suave text-alerta',
  chuva: 'bg-ceu-suave text-ceu',
  vento: 'bg-mato-suave text-mato',
  umidade: 'bg-mar-suave text-mar-forte',
};

export function CartaoTempo({ s, local }: { s: Situacao; local: string }) {
  const c = s.clima;
  if (!c) return s.estado === 'carregando' ? <TempoCarregando local={local} /> : <TempoIndisponivel s={s} local={local} />;

  const cena = cenaAgora(c);
  const { texto } = descreverTempo(c.agora.codigo);
  const hoje = c.dias[0];
  const detalhes = [
    { id: 'sensacao', icone: Thermometer, rotulo: 'Sensação', valor: `${Math.round(c.agora.sensacao)}°` },
    { id: 'chuva', icone: Umbrella, rotulo: 'Chuva', valor: hoje ? `${hoje.chuvaProb}%` : '—' },
    { id: 'vento', icone: Wind, rotulo: 'Vento', valor: `${Math.round(c.agora.vento)} km/h` },
    { id: 'umidade', icone: Droplets, rotulo: 'Umidade', valor: `${c.agora.umidade}%` },
  ] as const;

  return (
    <section aria-labelledby="tempo-titulo">
      <div className="relative h-50 overflow-hidden rounded-cartao shadow-cartao sm:h-60">
        <FundoTempo cena={cena} />
        <div className="relative flex flex-wrap items-start justify-between gap-2 p-4">
          <h2 id="tempo-titulo" className="rounded-full bg-white/85 px-3 py-1 text-sm backdrop-blur-sm">Agora em {local}</h2>
          <span className="rounded-full bg-white/85 px-3 py-1 text-sm font-bold backdrop-blur-sm">{dataHora(c.agora.hora)}</span>
        </div>
      </div>
      <div className="relative mx-3 -mt-10 flex flex-col gap-4 rounded-cartao border border-borda/80 bg-white p-4 shadow-cartao-alto sm:mx-5 sm:p-5">
        <div className="flex items-center gap-4">
          <span className="text-6xl leading-none font-bold tracking-tighter">{Math.round(c.agora.temp)}°</span>
          <span className="flex flex-col gap-0.5">
            <strong className="inline-flex items-center gap-1.5 text-lg">
              <IconeTempo codigo={c.agora.codigo} dia={c.agora.dia} tamanho={22} /> {texto}
            </strong>
            {hoje && <span className="text-tinta-2">máx {Math.round(hoje.max)}° · mín {Math.round(hoje.min)}°</span>}
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {detalhes.map(({ id, icone: Icone, rotulo, valor }) => (
            <div key={id} className="grid grid-cols-[auto_1fr] items-center gap-x-2.5">
              <IconeRedondo className={`row-span-2 size-10 ${DETALHE_COR[id]}`}>
                <Icone aria-hidden size={18} />
              </IconeRedondo>
              <dt className="text-xs text-tinta-2">{rotulo}</dt>
              <dd className="font-bold">{valor}</dd>
            </div>
          ))}
        </dl>
        <p className="flex flex-wrap items-center gap-1 text-xs text-tinta-3">
          {s.estado === 'carregando' ? 'Atualizando…' : `Atualizado ${idadeDosDados(c.buscadoEm)}`} · Open-Meteo
          {s.estado !== 'carregando' && (
            <button type="button" onClick={s.recarregar} aria-label="Atualizar a previsão" className="grid size-8 place-items-center rounded-full text-mar-forte hover:bg-mar-suave">
              <RefreshCw aria-hidden size={14} />
            </button>
          )}
        </p>
        <AvisoDesatualizado quando={c.buscadoEm} deQue="da previsão" falhou={s.estado === 'offline' || s.estado === 'erro'} />
      </div>
    </section>
  );
}
