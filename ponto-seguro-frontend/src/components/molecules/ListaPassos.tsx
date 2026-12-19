import { dividirPasso } from '../../lib/passos';

/** Passos numerados com linha tracejada entre eles. Cada passo: "Ação. Motivo" ou "Ação: motivo". */
export function ListaPassos({ passos }: { passos: string[] }) {
  return (
    <ol className="flex flex-col">
      {passos.map((p, i) => {
        const [acao, motivo] = dividirPasso(p);
        return (
          <li key={p} className="relative flex gap-3.5 pb-4 before:absolute before:top-9 before:bottom-0 before:left-[15px] before:border-l-2 before:border-dashed before:border-mar-borda last:pb-0 last:before:hidden">
            <span aria-hidden className="relative grid size-8 flex-none place-items-center rounded-full bg-mar text-sm font-bold text-white">{i + 1}</span>
            <span className="flex flex-col gap-0.5 pt-1">
              <span className="font-bold">{acao}</span>
              {motivo && <span className="text-tinta-2">{motivo}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
