import { BarraProgresso } from '../atoms/BarraProgresso';

export function Progresso({ valor, rotulo }: { valor: number; rotulo: string }) {
  return (
    <div className="flex flex-col gap-2">
      {/* Só para quem vê: a barra abaixo já diz o rótulo e a porcentagem ao leitor de tela. */}
      <div aria-hidden className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-tinta-2">{rotulo}</span>
        <strong className="text-lg">{valor}%</strong>
      </div>
      <BarraProgresso valor={valor} rotulo={rotulo} />
    </div>
  );
}
