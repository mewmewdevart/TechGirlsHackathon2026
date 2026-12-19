import { Carregando, Osso } from '../atoms/Esqueleto';

/** Skeleton no formato do cartão de alerta oficial. */
export function AlertasCarregando({ texto = 'Carregando os alertas oficiais do INMET…', quantos = 1 }: { texto?: string; quantos?: number }) {
  return (
    <Carregando texto={texto} className="flex flex-col gap-2.5">
      {Array.from({ length: quantos }, (_, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-md bg-areia-2 px-3.5 py-3">
          <div className="flex items-center gap-2">
            <Osso className="size-4.5 rounded-full" />
            <Osso className="h-4 w-28" />
            <Osso className="h-5 w-16 rounded-full" />
          </div>
          <Osso className="h-3 w-48" />
          <Osso className="h-3 w-24" />
        </div>
      ))}
    </Carregando>
  );
}
