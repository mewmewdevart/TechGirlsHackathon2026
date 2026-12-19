import { ExternalLink, Info } from 'lucide-react';

type Props = {
  fontes: string[];
  revisado: string;
  urlOficial?: string;
  rotuloOficial?: string;
};

export function Fonte({ fontes, revisado, urlOficial, rotuloOficial = 'Ver orientação oficial no SP Sempre Alerta' }: Props) {
  return (
    <details className="group text-sm text-tinta-2">
      <summary className="inline-flex min-h-8 items-center gap-1.5 font-bold text-mar-forte">
        <Info aria-hidden size={14} /> De onde vem esta informação?
      </summary>
      <div className="mt-2 flex flex-col gap-2">
        <p>
          {fontes.join('; ')}. Revisado em {revisado}.
        </p>
        {urlOficial && (
          <p>
            <a
              href={urlOficial}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-mar-forte underline hover:text-mar"
            >
              {rotuloOficial}
              <ExternalLink aria-hidden size={14} />
            </a>
          </p>
        )}
      </div>
    </details>
  );
}
