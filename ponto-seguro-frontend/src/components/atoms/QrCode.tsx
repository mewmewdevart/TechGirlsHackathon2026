import { useMemo } from 'react';
import qrcode from 'qrcode-generator';

/**
 * QR Code desenhado no próprio aparelho (funciona sem internet). Vira um SVG de um único caminho,
 * nítido na tela e no papel. A margem branca de 4 módulos é a que os leitores de QR pedem.
 */
export function QrCode({ valor, tamanho = 176, rotulo }: { valor: string; tamanho?: number; rotulo: string }) {
  const { n, d } = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(valor);
    qr.make();
    const total = qr.getModuleCount();
    let caminho = '';
    for (let l = 0; l < total; l++) {
      for (let c = 0; c < total; c++) if (qr.isDark(l, c)) caminho += `M${c + 4} ${l + 4}h1v1h-1z`;
    }
    return { n: total + 8, d: caminho };
  }, [valor]);

  return (
    <svg role="img" aria-label={rotulo} viewBox={`0 0 ${n} ${n}`} width={tamanho} height={tamanho} shapeRendering="crispEdges" className="bg-white">
      <rect width={n} height={n} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}
