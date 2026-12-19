 import { COR } from '../../lib/cores';

export type Pose = 'oi' | 'mochila' | 'guarda-chuva' | 'festa' | 'pensando' | 'mapa' | 'coracao' | 'calma' | 'guia' | 'prancheta' | 'telefone' | 'cadeado';

const PELO = '#b98352';
const PELO_ESCURO = '#8e5d36';
const FOCINHO = '#dcb086';
const NARIZ = '#4a2e1a';
// Pelo e rosto: as cores próprias da Capi (não mudam com o tema).
// Roupa e acessórios: as cores oficiais do app, para a Capi combinar com o resto das telas.
const CAPA = COR.dourado;
const CAPA_ESCURA = COR.alerta;
const MAR = COR.mar;
const CORAL = COR.perigo;
const AGUA = COR.marBorda;

function Braco({ d, paw }: { d: string; paw: [number, number] }) {
  return (
    <>
      <path d={d} stroke={CAPA} strokeWidth={11} strokeLinecap="round" fill="none" />
      <path d={d} stroke={CAPA_ESCURA} strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.1} />
      <circle cx={paw[0]} cy={paw[1]} r={5.6} fill={PELO} />
    </>
  );
}

function Olhos({ feliz, cima }: { feliz?: boolean; cima?: boolean }) {
  if (feliz) {
    return (
      <g className="capi-olhos" stroke="#24160c" strokeWidth={2.6} strokeLinecap="round" fill="none">
        <path d="M40 40 Q44 35.5 48 40" />
        <path d="M72 40 Q76 35.5 80 40" />
      </g>
    );
  }
  if (cima) {
    return (
      <g className="capi-olhos">
        <circle cx={44} cy={37.5} r={3.6} fill="#24160c" />
        <circle cx={76} cy={37.5} r={3.6} fill="#24160c" />
        <circle cx={45.2} cy={36.2} r={1.2} fill="#fff" />
        <circle cx={77.2} cy={36.2} r={1.2} fill="#fff" />
      </g>
    );
  }
  return (
    <g className="capi-olhos">
      <circle cx={44} cy={39} r={3.8} fill="#24160c" />
      <circle cx={76} cy={39} r={3.8} fill="#24160c" />
      <path d="M39.4 37.6 Q44 36.4 48.6 37.6 A4.6 4.6 0 0 0 39.4 37.6 Z" fill={PELO} />
      <path d="M71.4 37.6 Q76 36.4 80.6 37.6 A4.6 4.6 0 0 0 71.4 37.6 Z" fill={PELO} />
      <circle cx={45.3} cy={40.4} r={1.1} fill="#fff" />
      <circle cx={77.3} cy={40.4} r={1.1} fill="#fff" />
    </g>
  );
}

function Mexerica() {
  return (
    <g className="capi-mexerica">
      <circle cx={67} cy={20} r={7} fill="#c98a6b" />
      <circle cx={65} cy={18} r={2} fill="#fff" opacity={0.35} />
      <path d="M67 13.2 q4.5 -4.5 9 -1.2 q-4.5 3.4 -9 1.2z" fill="#5f8f55" />
    </g>
  );
}

function Cabeca({ pose }: { pose: Pose }) {
  const feliz = pose === 'oi' || pose === 'festa' || pose === 'calma';
  return (
    <g>
      <ellipse cx={33} cy={30} rx={5.5} ry={5} fill={PELO_ESCURO} />
      <ellipse cx={87} cy={30} rx={5.5} ry={5} fill={PELO_ESCURO} />
      <rect x={23} y={25} width={74} height={48} rx={21} fill={PELO} />
      <path d="M53 26.5 Q58 19.5 62 26.5" stroke={PELO_ESCURO} strokeWidth={3} strokeLinecap="round" fill="none" />
      <rect x={35} y={45} width={50} height={27} rx={13} fill={FOCINHO} />
      <rect x={48} y={47} width={24} height={8.5} rx={4.2} fill={NARIZ} />
      <ellipse cx={53.5} cy={49.2} rx={2.6} ry={1} fill="#fff" opacity={0.4} />
      {pose === 'festa' ? (
        <path d="M54.5 61 Q60 69.5 65.5 61 Z" fill={NARIZ} />
      ) : (
        <path d="M54.5 62 Q60 66.5 65.5 62" stroke={NARIZ} strokeWidth={2} strokeLinecap="round" fill="none" />
      )}
      <Olhos feliz={feliz} cima={pose === 'pensando'} />
      <ellipse cx={31.5} cy={55} rx={4.6} ry={3} fill="#f09a7e" opacity={0.55} />
      <ellipse cx={88.5} cy={55} rx={4.6} ry={3} fill="#f09a7e" opacity={0.55} />
      {(pose === 'oi' || pose === 'calma' || pose === 'coracao') && <Mexerica />}
    </g>
  );
}

function Corpo() {
  return (
    <>
      <ellipse cx={47} cy={108} rx={9} ry={5} fill={PELO_ESCURO} />
      <ellipse cx={73} cy={108} rx={9} ry={5} fill={PELO_ESCURO} />
      <path d="M36 106 C33 86 39 70 60 69 C81 70 87 86 84 106 Q60 112 36 106 Z" fill={CAPA} />
      <g opacity={0.55}>
        <path d="M60 75 L60 107" stroke={CAPA_ESCURA} strokeWidth={1.6} />
        <circle cx={64.5} cy={84} r={1.9} fill={CAPA_ESCURA} />
        <circle cx={64.5} cy={95} r={1.9} fill={CAPA_ESCURA} />
        <path d="M45 72 Q60 81 75 72" stroke={CAPA_ESCURA} strokeWidth={3} strokeLinecap="round" fill="none" />
      </g>
    </>
  );
}

const BRACO_ESQ_BAIXO = <Braco d="M41 78 Q35 88 37 96" paw={[37, 97]} />;
const BRACO_DIR_BAIXO = <Braco d="M79 78 Q85 88 83 96" paw={[83, 97]} />;

function Confete() {
  const pecas: [number, number, string, number][] = [
    [14, 30, CAPA, 20], [22, 14, CORAL, -30], [100, 16, MAR, 40], [108, 38, AGUA, -15],
    [10, 60, MAR, 60], [110, 66, CORAL, 25], [30, 4, AGUA, 10], [90, 4, CAPA, -45],
  ];
  return (
    <>
      {pecas.map(([x, y, cor, rot], i) => (
        <g key={`${x}-${y}`} transform={`rotate(${rot} ${x + 3} ${y + 1.6})`}>
          <rect className="capi-confete" style={{ animationDelay: `${(i % 4) * 0.3}s` }} x={x} y={y} width={6} height={3.2} rx={1.2} fill={cor} />
        </g>
      ))}
    </>
  );
}

function Gota({ x, y, atraso }: { x: number; y: number; atraso: number }) {
  return <path className="capi-gota" style={{ animationDelay: `${atraso}s` }} d={`M${x} ${y} q-3.5 5 0 7.5 q3.5 -2.5 0 -7.5z`} fill={AGUA} />;
}

export function Mascote({ pose = 'oi', tamanho = 96, titulo }: { pose?: Pose; tamanho?: number; titulo?: string }) {
  return (
    <svg
      className="capi block flex-none origin-[50%_90%] animate-balancar overflow-visible"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 120 120"
      role={titulo ? 'img' : undefined}
      aria-hidden={titulo ? undefined : true}
      aria-label={titulo}
      focusable="false"
    >
      <g className="animate-surgir [transform-box:fill-box] origin-bottom">
        <ellipse cx={60} cy={113} rx={32} ry={4.5} fill="#3b2a1a" opacity={0.09} />

        {pose === 'mochila' && <rect x={82} y={76} width={13} height={24} rx={5} fill={MAR} />}

        <Corpo />

        {pose === 'guarda-chuva' && (
          <g transform="rotate(-12 64 24)">
            <line x1={64} y1={30} x2={64} y2={92} stroke={COR.tinta} strokeWidth={2.6} strokeLinecap="round" />
            <path d="M64 92 q0 6 5 6 q5 0 5 -5" stroke={COR.tinta} strokeWidth={2.6} strokeLinecap="round" fill="none" />
            <line x1={64} y1={9} x2={64} y2={3} stroke={COR.tinta} strokeWidth={2.6} strokeLinecap="round" />
            <path d="M18 31 Q64 -9 110 31 Q98.5 24 87 31 Q75.5 24 64 31 Q52.5 24 41 31 Q29.5 24 18 31 Z" fill={MAR} />
            <path d="M64 31 Q60 10 64 9 Q68 10 64 31 Z M41 31 Q46 12 64 9 M87 31 Q82 12 64 9" stroke="#fff" strokeOpacity={0.25} strokeWidth={1.4} fill="none" />
          </g>
        )}

        <Cabeca pose={pose} />

        {pose === 'oi' && (
          <>
            {BRACO_ESQ_BAIXO}
            <g className="capi-aceno">
              <Braco d="M80 80 L94 62" paw={[95, 60]} />
            </g>
            <g className="capi-ondas" stroke={MAR} strokeWidth={2.2} strokeLinecap="round" fill="none">
              <path d="M103 52 q3.5 4 0 8" />
              <path d="M108 48 q6 8 0 16" />
            </g>
          </>
        )}

        {pose === 'mochila' && (
          <>
            <g stroke={MAR} strokeWidth={5} strokeLinecap="round">
              <path d="M47 74 L48 103" />
              <path d="M73 74 L72 103" />
            </g>
            <rect x={44} y={86} width={8} height={5} rx={1.5} fill={COR.pessegoSuave} />
            <rect x={68} y={86} width={8} height={5} rx={1.5} fill={COR.pessegoSuave} />
            {BRACO_ESQ_BAIXO}
            {BRACO_DIR_BAIXO}
          </>
        )}

        {pose === 'guarda-chuva' && (
          <>
            {BRACO_ESQ_BAIXO}
            <Braco d="M80 79 Q87 86 79 88" paw={[78, 88]} />
            <Gota x={10} y={46} atraso={0} />
            <Gota x={112} y={58} atraso={0.4} />
            <Gota x={16} y={78} atraso={0.8} />
            <Gota x={106} y={86} atraso={1.2} />
          </>
        )}

        {pose === 'festa' && (
          <>
            <Confete />
            <Braco d="M40 80 L26 62" paw={[25, 60]} />
            <Braco d="M80 80 L94 62" paw={[95, 60]} />
          </>
        )}

        {pose === 'pensando' && (
          <>
            {BRACO_ESQ_BAIXO}
            <Braco d="M81 80 Q80 73 73 70" paw={[72, 70]} />
            <g className="capi-balao">
              <circle cx={96} cy={37} r={2.2} fill="#fff" stroke={COR.borda} strokeWidth={1.2} />
              <circle cx={99} cy={29} r={3.2} fill="#fff" stroke={COR.borda} strokeWidth={1.2} />
              <circle cx={104} cy={15} r={11} fill="#fff" stroke={COR.borda} strokeWidth={1.4} />
              <text x={104} y={20.5} textAnchor="middle" fontSize={15} fontWeight={800} fill={MAR} fontFamily="Atkinson Hyperlegible Next Variable, sans-serif">?</text>
            </g>
          </>
        )}

        {pose === 'mapa' && (
          <>
            {BRACO_ESQ_BAIXO}
            <Braco d="M80 80 L94 66" paw={[95, 64]} />
            <g className="capi-pino">
              {/* O pino da logo do Ponto Seguro (mesmo arquivo do topo do site). */}
              <image href="./logo.svg" x={87} y={28} width={26} height={32.5} preserveAspectRatio="xMidYMax meet" />
            </g>
          </>
        )}

        {pose === 'coracao' && (
          <>
            <Braco d="M40 80 Q44 90 52 90" paw={[53, 89]} />
            <Braco d="M80 80 Q76 90 68 90" paw={[67, 89]} />
            <g className="capi-coracao">
              <path d="M60 101 C46 91 46 81 53 80 C57 79.5 59.5 82 60 84 C60.5 82 63 79.5 67 80 C74 81 74 91 60 101 Z" fill={CORAL} />
              <ellipse cx={55} cy={84} rx={2} ry={1.3} fill="#fff" opacity={0.5} />
            </g>
          </>
        )}

        {/* Segurando um guia aberto: telas de orientação. */}
        {pose === 'guia' && (
          <>
            <path d="M41 84 Q51 81 59.5 85 L59.5 100 Q51 96.5 41 99 Z" fill="#fff" stroke={MAR} strokeWidth={2} strokeLinejoin="round" />
            <path d="M79 84 Q69 81 60.5 85 L60.5 100 Q69 96.5 79 99 Z" fill="#fff" stroke={MAR} strokeWidth={2} strokeLinejoin="round" />
            <g stroke={COR.marBorda} strokeWidth={1.4} strokeLinecap="round">
              <path d="M45 88.5 Q51 87 56 89" />
              <path d="M45 92.5 Q51 91 56 93" />
              <path d="M64 89 Q69 87 75 88.5" />
              <path d="M64 93 Q69 91 75 92.5" />
            </g>
            <Braco d="M41 78 Q37 88 42 94" paw={[43, 94]} />
            <Braco d="M79 78 Q83 88 78 94" paw={[77, 94]} />
          </>
        )}

        {/* Com uma prancheta marcada: plano e lista de tarefas. */}
        {pose === 'prancheta' && (
          <>
            {BRACO_ESQ_BAIXO}
            <rect x={66} y={77} width={24} height={30} rx={3} fill="#fff" stroke={MAR} strokeWidth={2} />
            <rect x={73} y={74} width={10} height={6} rx={2} fill={MAR} />
            <g strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M70 86 l2 2 l3.5 -4" stroke={COR.mato} strokeWidth={1.8} />
              <path d="M78 86 L86 86" stroke={COR.marBorda} strokeWidth={1.6} />
              <path d="M70 94 l2 2 l3.5 -4" stroke={COR.mato} strokeWidth={1.8} />
              <path d="M78 94 L86 94" stroke={COR.marBorda} strokeWidth={1.6} />
              <path d="M78 101 L86 101" stroke={COR.marBorda} strokeWidth={1.6} />
            </g>
            <Braco d="M79 78 Q76 90 70 99" paw={[69, 99]} />
          </>
        )}

        {/* Ao telefone: orientação de como ligar para o 193/192. */}
        {pose === 'telefone' && (
          <>
            {BRACO_ESQ_BAIXO}
            <Braco d="M80 79 Q92 74 91 62" paw={[91, 60]} />
            <rect x={86} y={41} width={10} height={19} rx={2.5} fill={COR.tinta} />
            <rect x={87.6} y={43.5} width={6.8} height={12} rx={1} fill={COR.marBorda} />
          </>
        )}

        {/* Com um cadeado: privacidade e dados guardados no aparelho. */}
        {pose === 'cadeado' && (
          <>
            <path d="M53.5 87 v-5 a6.5 6.5 0 0 1 13 0 v5" stroke={MAR} strokeWidth={3} fill="none" strokeLinecap="round" />
            <rect x={49} y={86} width={22} height={17} rx={3.5} fill={MAR} />
            <circle cx={60} cy={93} r={2.4} fill="#fff" />
            <rect x={59} y={94} width={2} height={4.5} rx={1} fill="#fff" />
            <Braco d="M41 78 Q39 89 48 95" paw={[49, 95]} />
            <Braco d="M79 78 Q81 89 72 95" paw={[71, 95]} />
          </>
        )}

        {pose === 'calma' && (
          <>
            {BRACO_ESQ_BAIXO}
            {BRACO_DIR_BAIXO}
            <g fill={MAR}>
              <circle className="capi-respiro" cx={14} cy={40} r={2} />
              <circle className="capi-respiro" style={{ animationDelay: '1.2s' }} cx={106} cy={34} r={2.6} />
              <circle className="capi-respiro" style={{ animationDelay: '2.4s' }} cx={110} cy={78} r={1.8} />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}
