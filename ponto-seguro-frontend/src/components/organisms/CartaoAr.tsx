import { qualidadeDoAr, type Clima } from '../../lib/clima';
import { cx } from '../../lib/cx';
import { Cartao } from '../atoms/Cartao';
import { MedidorAr } from '../atoms/Ilustracoes';

const COR_NIVEL = { bom: 'text-mato', medio: 'text-mar-forte', ruim: 'text-alerta', perigo: 'text-perigo' };

export function CartaoAr({ clima }: { clima: Clima | null }) {
  if (!clima?.ar) return null;
  const q = qualidadeDoAr(clima.ar.aqi);
  const hoje = clima.dias[0];
  const dados = [
    ['Índice', String(clima.ar.aqi)],
    ['Partículas finas', `${Math.round(clima.ar.pm25)} µg/m³`],
    ...(hoje ? [['Índice UV máx.', String(Math.round(hoje.uv))]] : []),
  ];
  return (
    <Cartao as="section" aria-labelledby="ar-titulo" className="flex flex-col gap-2">
      <h2 id="ar-titulo" className="text-lg">
        Qualidade do ar hoje: <span className={COR_NIVEL[q.nivel]}>{q.texto.toLowerCase()}</span>
      </h2>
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
