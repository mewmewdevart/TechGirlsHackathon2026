import { qualidadeDoAr, type Clima } from '../../lib/clima';
import { cx } from '../../lib/cx';
import { Cartao } from '../atoms/Cartao';
import { Carregando, Osso } from '../atoms/Esqueleto';
import { MedidorAr } from '../atoms/MedidorAr';
import { AvisoDesatualizado } from '../molecules/AvisoDesatualizado';

const COR_NIVEL = { bom: 'text-mato', medio: 'text-mar-forte', ruim: 'text-alerta', perigo: 'text-perigo' };

export function CartaoAr({ clima, carregando }: { clima: Clima | null; carregando?: boolean }) {
  if (!clima && carregando) {
    return (
      <Cartao>
        <Carregando texto="Carregando a qualidade do ar…" className="flex flex-col gap-3">
          <Osso className="h-6 w-3/4" />
          <Osso className="h-3 w-full rounded-full" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex justify-between py-1">
              <Osso className="h-4 w-36" />
              <Osso className="h-4 w-10" />
            </div>
          ))}
        </Carregando>
      </Cartao>
    );
  }
  if (!clima?.ar) return null;
  const q = qualidadeDoAr(clima.ar.aqi);
  const hoje = clima.dias[0];
  const dados = [
    ['Nota do ar (quanto menor, melhor)', String(clima.ar.aqi)],
    ['Poeira e fumaça no ar', clima.ar.pm25 <= 15 ? 'pouca' : clima.ar.pm25 <= 35 ? 'média' : 'muita'],
    ...(hoje ? [['Força do sol hoje (UV)', `${Math.round(hoje.uv)}${hoje.uv >= 8 ? ', muito forte' : hoje.uv >= 6 ? ', forte' : ''}`]] : []),
  ];
  return (
    <Cartao as="section" aria-labelledby="ar-titulo" className="flex flex-col gap-2">
      <h2 id="ar-titulo" className="text-lg">
        Qualidade do ar hoje: <span className={COR_NIVEL[q.nivel]}>{q.texto.toLowerCase()}</span>
      </h2>
      <AvisoDesatualizado quando={clima.buscadoEm} deQue="da qualidade do ar" />
      <MedidorAr valor={clima.ar.aqi} texto={q.texto} />
      <ul className="flex flex-col divide-y divide-borda text-sm">
        {dados.map(([rotulo, valor]) => (
          <li key={rotulo} className="flex justify-between py-1.5">
            <span className="text-tinta-2">{rotulo}</span> <strong>{valor}</strong>
          </li>
        ))}
      </ul>
      {(q.nivel === 'ruim' || q.nivel === 'perigo') && (
        <p className={cx('text-sm text-tinta-2')}>Quem tem asma ou bronquite deve evitar esforço ao ar livre.</p>
      )}
    </Cartao>
  );
}
