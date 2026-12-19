import type { GuiaId } from '../../data/guias';
import type { Tema } from '../../lib/clima';

const C = {
  areia: '#f5f6f2',
  branco: '#ffffff',
  verdeAgua: '#658e9c',
  verdeAguaClaro: '#a9c4cc',
  mato: '#8cba80',
  matoEscuro: '#5f8f55',
  montanha: '#4d5382',
  montanhaClara: '#8a8fbf',
  laranja: '#c98a6b',
  pessego: '#f4f5df',
  sol: '#e3d77a',
  agua: '#658e9c',
  aguaClara: '#bcd3da',
  terra: '#9c7a5c',
  terraClara: '#c9ab8a',
  cinza: '#8a8797',
  cinzaClaro: '#dcdbe3',
  noite: '#3c334b',
  vermelho: '#b5484f',
  roxo: '#514663',
};

const CEU: Record<Tema, [string, string]> = {
  sol: ['#a9c4cc', '#eef3f1'],
  noite: ['#3c334b', '#5d5274'],
  nublado: ['#b9bfc9', '#eceee7'],
  chuva: ['#7a8ea0', '#b6c2cc'],
  tempestade: ['#3f3a55', '#6a6485'],
  frio: ['#c4d8df', '#f1f5f6'],
};

function Nuvem({ x, y, s = 1, cor = C.branco, o = 1 }: { x: number; y: number; s?: number; cor?: string; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={cor} opacity={o}>
      <ellipse cx="0" cy="10" rx="34" ry="11" />
      <circle cx="-12" cy="4" r="12" />
      <circle cx="8" cy="0" r="15" />
      <circle cx="24" cy="6" r="10" />
    </g>
  );
}

function Casa({ x, y, s = 1, telhado = C.laranja, parede = C.branco, janela = C.sol }: {
  x: number; y: number; s?: number; telhado?: string; parede?: string; janela?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-14" y="-16" width="28" height="22" fill={parede} rx="1.5" />
      <path d="M-18 -15 L0 -30 L18 -15 Z" fill={telhado} />
      <rect x="-9" y="-10" width="7" height="7" fill={janela} rx="1" />
      <rect x="3" y="-7" width="7" height="13" fill={C.verdeAgua} rx="1" />
    </g>
  );
}

function Arvore({ x, y, s = 1, cor = C.matoEscuro }: { x: number; y: number; s?: number; cor?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-1.5" y="-6" width="3" height="10" fill={C.terra} />
      <circle cx="0" cy="-12" r="9" fill={cor} />
    </g>
  );
}

export function CenaTempo({ tema }: { tema: Tema }) {
  const [c1, c2] = CEU[tema];
  const escuro = tema === 'noite' || tema === 'tempestade';
  const id = `ceu-${tema}`;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill={`url(#${id})`} />

      {tema === 'sol' && <circle cx="318" cy="52" r="24" fill={C.sol} />}
      {tema === 'frio' && <circle cx="318" cy="52" r="20" fill="#f4f5df" />}
      {tema === 'noite' && (
        <g>
          <circle cx="318" cy="48" r="16" fill="#f4f5df" />
          <circle cx="326" cy="42" r="14" fill={c1} />
          {[[60, 30], [120, 50], [200, 24], [250, 60], [370, 90], [30, 80]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#fff" opacity="0.8" />
          ))}
        </g>
      )}

      {(tema === 'sol' || tema === 'frio') && <><Nuvem x={90} y={40} s={0.8} /><Nuvem x={230} y={70} s={0.6} o={0.9} /></>}
      {tema === 'nublado' && <><Nuvem x={80} y={40} /><Nuvem x={250} y={30} s={1.2} /><Nuvem x={350} y={78} s={0.8} /></>}
      {(tema === 'chuva' || tema === 'tempestade') && (
        <g>
          <Nuvem x={90} y={34} s={1.2} cor={escuro ? '#8a8fbf' : '#e7f0f3'} />
          <Nuvem x={260} y={28} s={1.4} cor={escuro ? '#7a7f9f' : '#dfe3d8'} />
          <g stroke={escuro ? '#c6c9df' : '#ffffff'} strokeWidth="2" strokeLinecap="round" opacity="0.75">
            {[60, 90, 120, 210, 240, 270, 300, 330].map((x, i) => (
              <line key={x} x1={x} y1={60 + (i % 2) * 8} x2={x - 6} y2={76 + (i % 2) * 8} />
            ))}
          </g>
          {tema === 'tempestade' && <path d="M268 52 L254 82 L266 82 L256 108 L282 72 L270 72 L280 52 Z" fill={C.sol} />}
        </g>
      )}

      <path d="M0 132 L70 78 L120 112 L180 64 L250 120 L310 84 L400 128 L400 190 L0 190 Z" fill={escuro ? '#4d5382' : C.montanhaClara} />
      <path d="M0 148 L50 118 L110 140 L170 104 L230 140 L300 112 L400 146 L400 190 L0 190 Z" fill={escuro ? '#3c4169' : C.montanha} />
      <path d="M0 160 Q90 132 190 154 T400 150 L400 190 L0 190 Z" fill={escuro ? '#5f8f55' : C.mato} />
      <path d="M0 176 Q120 156 240 172 T400 170 L400 190 L0 190 Z" fill={escuro ? '#446e3d' : C.matoEscuro} />
      <Casa x={92} y={168} s={0.9} janela={escuro ? C.sol : '#d7e5ea'} />
      <Casa x={126} y={170} s={0.75} telhado={C.verdeAgua} janela={escuro ? C.sol : '#d7e5ea'} />
      <Casa x={292} y={166} s={0.85} telhado={C.terraClara} janela={escuro ? C.sol : '#d7e5ea'} />
      <Arvore x={60} y={170} s={0.9} />
      <Arvore x={160} y={168} s={0.8} cor={C.mato} />
      <Arvore x={330} y={168} s={1} />
      <Arvore x={258} y={170} s={0.7} cor={C.mato} />
      {tema === 'frio' && <path d="M0 176 Q120 156 240 172 T400 170 L400 174 Q240 178 120 162 T0 180 Z" fill="#ffffff" opacity="0.8" />}
    </svg>
  );
}



function Gota({ x, y, s = 1, cor = C.agua }: { x: number; y: number; s?: number; cor?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -7 C3 -2 5 1 5 3 A5 5 0 0 1 -5 3 C-5 1 -3 -2 0 -7 Z" fill={cor} />;
}

function Floco({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#658e9c" strokeWidth="2" strokeLinecap="round">
      <line x1="-6" y1="0" x2="6" y2="0" /><line x1="-3" y1="-5.2" x2="3" y2="5.2" /><line x1="-3" y1="5.2" x2="3" y2="-5.2" />
    </g>
  );
}

function Sol({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g stroke={C.sol} strokeWidth="3" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1="0" y1={-(r + 4)} x2="0" y2={-(r + 10)} transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r={r} fill={C.sol} />
    </g>
  );
}

const CENAS: Record<GuiaId, () => React.ReactElement> = {
  enchente: () => (
    <>
      <Nuvem x={42} y={20} s={0.6} cor="#9aa6b3" />
      <Gota x={30} y={40} s={0.7} /><Gota x={50} y={34} s={0.7} /><Gota x={70} y={42} s={0.7} />
      <Casa x={78} y={70} s={1.15} />
      <path d="M0 74 Q15 68 30 74 T60 74 T90 74 T120 74 L120 100 L0 100 Z" fill={C.agua} />
      <path d="M0 84 Q15 78 30 84 T60 84 T90 84 T120 84 L120 100 L0 100 Z" fill="#4d5382" />
    </>
  ),
  tempestade: () => (
    <>
      <Nuvem x={60} y={34} s={1.15} cor="#6a6485" />
      <path d="M62 48 L50 72 L60 72 L52 94 L76 62 L65 62 L74 48 Z" fill={C.sol} />
      {[[28, 66], [38, 80], [88, 70], [98, 86], [80, 92]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.2" fill="#ffffff" stroke="#b6bbd4" />)}
    </>
  ),
  vendaval: () => (
    <>
      <path d="M0 92 Q60 84 120 92 L120 100 L0 100 Z" fill={C.mato} />
      <path d="M70 92 Q68 70 80 54" stroke={C.terra} strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="88" cy="44" rx="20" ry="13" fill={C.matoEscuro} transform="rotate(25 88 44)" />
      <g stroke={C.verdeAgua} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M8 34 H40 a6 6 0 1 0 -6 -6" />
        <path d="M14 52 H52" />
        <path d="M8 68 H34 a5 5 0 1 1 -5 5" />
      </g>
    </>
  ),
  deslizamento: () => (
    <>
      <path d="M0 30 Q30 26 60 52 Q86 74 120 80 L120 100 L0 100 Z" fill={C.mato} />
      <path d="M30 34 Q52 48 62 66 Q76 86 104 92 L60 100 L20 100 Q36 70 30 34 Z" fill={C.terra} />
      <circle cx="56" cy="70" r="5" fill={C.terraClara} /><circle cx="70" cy="84" r="4" fill={C.terraClara} /><circle cx="44" cy="84" r="3.5" fill={C.terraClara} />
      <g transform="rotate(-12 96 70)"><Casa x={96} y={78} s={0.85} /></g>
    </>
  ),
  calor: () => (
    <>
      <Sol x={44} y={40} r={16} />
      <rect x="78" y="44" width="18" height="40" rx="6" fill="#c4d8df" stroke={C.agua} strokeWidth="2" />
      <rect x="82" y="38" width="10" height="8" rx="2" fill={C.verdeAgua} />
      <rect x="80" y="62" width="14" height="20" rx="4" fill={C.agua} opacity="0.7" />
    </>
  ),
  frio: () => (
    <>
      <Floco x={24} y={26} /><Floco x={96} y={22} s={0.8} /><Floco x={60} y={14} s={0.7} /><Floco x={18} y={60} s={0.7} />
      <Casa x={64} y={82} s={1.15} telhado={C.montanha} />
      <path d="M43 48 L64 30 L85 48 Q64 44 43 48 Z" fill="#ffffff" />
      <path d="M0 90 Q60 82 120 90 L120 100 L0 100 Z" fill="#ffffff" />
    </>
  ),
  seca: () => (
    <>
      <Sol x={88} y={30} r={14} />
      <path d="M0 70 L120 70 L120 100 L0 100 Z" fill={C.terraClara} />
      <g stroke={C.terra} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M10 78 L24 86 L20 96" /><path d="M24 86 L40 82" /><path d="M60 76 L70 88 L86 84 L96 96" /><path d="M70 88 L66 98" />
      </g>
      <path d="M36 70 Q34 56 28 50 M36 62 Q40 54 46 52" stroke="#8f8a52" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  ),
  fumaca: () => (
    <>
      <circle cx="74" cy="26" r="12" fill={C.cinzaClaro} /><circle cx="88" cy="18" r="9" fill={C.cinzaClaro} /><circle cx="60" cy="34" r="9" fill={C.cinza} opacity="0.6" />
      <path d="M0 78 Q50 56 120 76 L120 100 L0 100 Z" fill={C.matoEscuro} />
      <path d="M56 76 Q48 62 58 50 Q60 60 66 58 Q64 48 72 40 Q76 56 84 60 Q90 68 82 78 Z" fill={C.laranja} />
      <path d="M64 76 Q60 68 66 62 Q68 68 72 66 Q76 72 72 78 Z" fill={C.sol} />
      <Arvore x={26} y={78} s={1} cor={C.mato} />
    </>
  ),
  dengue: () => (
    <>
      <path d="M28 60 L32 92 H74 L78 60 Z" fill={C.montanhaClara} />
      <ellipse cx="53" cy="60" rx="25" ry="5" fill={C.agua} />
      <g transform="translate(86 32)">
        <ellipse cx="0" cy="0" rx="12" ry="4.5" fill="#3c334b" />
        <ellipse cx="-2" cy="-7" rx="8" ry="4" fill="#ffffff" opacity="0.85" transform="rotate(-25)" />
        <ellipse cx="4" cy="-7" rx="8" ry="4" fill="#ffffff" opacity="0.85" transform="rotate(20)" />
        <g stroke="#3c334b" strokeWidth="1.5" strokeLinecap="round"><line x1="-6" y1="3" x2="-12" y2="12" /><line x1="0" y1="4" x2="-2" y2="14" /><line x1="6" y1="3" x2="10" y2="12" /></g>
        <line x1="12" y1="0" x2="20" y2="2" stroke="#3c334b" strokeWidth="1.5" />
      </g>
    </>
  ),
  'sem-energia': () => (
    <>
      <circle cx="96" cy="22" r="10" fill="#3c334b" opacity="0.25" />
      <path d="M0 92 Q60 86 120 92 L120 100 L0 100 Z" fill="#c8cec0" />
      <Casa x={42} y={80} s={1.2} janela="#4d5382" parede="#e2e5dc" />
      <path d="M84 56 L120 40 L120 76 Z" fill={C.sol} opacity="0.5" />
      <rect x="70" y="52" width="16" height="9" rx="2" fill={C.verdeAgua} transform="rotate(-20 78 56)" />
    </>
  ),
  afogamento: () => (
    <>
      <path d="M0 66 Q15 60 30 66 T60 66 T90 66 T120 66 L120 100 L0 100 Z" fill={C.agua} />
      <path d="M0 80 Q15 74 30 80 T60 80 T90 80 T120 80 L120 100 L0 100 Z" fill="#4d5382" />
      <g transform="translate(60 56)">
        <circle r="20" fill="none" stroke="#ffffff" strokeWidth="11" />
        <circle r="20" fill="none" stroke={C.vermelho} strokeWidth="11" strokeDasharray="15.7 15.7" />
      </g>
    </>
  ),
  'produtos-perigosos': () => (
    <>
      <rect x="30" y="38" width="34" height="50" rx="8" fill="#ffffff" stroke={C.cinza} strokeWidth="2" />
      <rect x="40" y="28" width="14" height="12" rx="2" fill={C.verdeAgua} />
      <path d="M47 50 L58 64 L47 78 L36 64 Z" fill={C.laranja} />
      <text x="47" y="69" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">!</text>
      <Gota x={86} y={74} s={1.6} cor={C.roxo} />
    </>
  ),
};

export function CenaGuia({ id, className = 'h-22 w-26 flex-none' }: { id: GuiaId; className?: string }) {
  const Cena = CENAS[id];
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden focusable="false">
      <Cena />
    </svg>
  );
}

export function MedidorAr({ valor, texto }: { valor: number; texto: string }) {
  const max = 200;
  const ang = Math.PI * (1 - Math.min(valor, max) / max);
  const x = 100 + 56 * Math.cos(ang);
  const y = 100 - 56 * Math.sin(ang);
  const faixas = ['var(--color-oliva)', 'var(--color-dourado)', '#d8b377', '#c97e6e', 'var(--color-perigo)', 'var(--color-ameixa)'];
  return (
    <svg className="mx-auto mt-1 block w-full max-w-60" viewBox="0 0 200 150" role="img" aria-label={`Qualidade do ar: ${valor}, ${texto}`}>
      {faixas.map((cor, i) => {
        const a1 = Math.PI * (1 - i / faixas.length);
        const a2 = Math.PI * (1 - (i + 1) / faixas.length);
        const r = 80;
        const p = (a: number) => `${100 + r * Math.cos(a)} ${100 - r * Math.sin(a)}`;
        return <path key={cor} d={`M ${p(a1)} A ${r} ${r} 0 0 1 ${p(a2)}`} stroke={cor} strokeWidth="18" fill="none" />;
      })}
      <line x1="100" y1="100" x2={x} y2={y} stroke="var(--color-tinta)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="7" fill="var(--color-tinta)" />
      <text x="100" y="142" textAnchor="middle" fontSize="28" fontWeight="800" fill="var(--color-tinta)">{valor}</text>
    </svg>
  );
}
