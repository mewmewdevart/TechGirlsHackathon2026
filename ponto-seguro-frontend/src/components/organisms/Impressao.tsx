import { NUMEROS_EMERGENCIA } from '../../data/guias';
import { dataLonga } from '../../lib/format';

/** Endereço do site sem "https://" nem barra final, para caber no rodapé do papel. */
function enderecoSite(): string {
  const url = import.meta.env.VITE_SITE_URL || (typeof location === 'undefined' ? '' : location.origin);
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

/**
 * Só aparecem no papel (hidden + print:flex). O logo vai como <img>: a máscara CSS do topo do app
 * depende de cor de fundo, que o navegador não imprime por padrão.
 */
export function CabecalhoImpressao() {
  return (
    <header className="mb-6 hidden items-center justify-between gap-4 border-b-2 border-mar pb-3 print:flex">
      <div className="flex items-center gap-3">
        <img src="./logo.svg" alt="" width={44} height={55} className="h-14 w-auto" />
        <div className="flex flex-col leading-tight">
          <strong className="text-2xl text-tinta">Ponto Seguro</strong>
          <span className="text-sm text-tinta-2">Calma, nós temos um plano.</span>
        </div>
      </div>
      <p className="text-right text-xs text-tinta-3">
        Impresso em {dataLonga(new Date())}
        <br />
        {enderecoSite()}
      </p>
    </header>
  );
}

export function RodapeImpressao() {
  return (
    <footer className="mt-8 hidden break-inside-avoid flex-col gap-3 rounded-cartao border border-borda-forte bg-areia-2 p-4 text-xs text-tinta-2 [print-color-adjust:exact] print:flex">
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-tinta">
        <strong className="text-perigo">Em perigo, ligue:</strong>
        {NUMEROS_EMERGENCIA.map((n) => (
          <span key={n.numero}>
            <strong>{n.numero}</strong> {n.nome}
          </span>
        ))}
      </p>
      <div className="flex items-start justify-between gap-6 border-t border-borda-forte/60 pt-3">
        <div className="flex items-start gap-2.5">
          <img src="./logo.svg" alt="" width={24} height={30} className="h-8 w-auto flex-none" />
          <p className="max-w-sm leading-relaxed">
            <strong className="text-tinta">Ponto Seguro</strong> · orientações de preparo para emergências climáticas. <strong className="text-tinta">Não substitui</strong> médico,
            posto de saúde nem a Defesa Civil.
          </p>
        </div>
        <p className="flex-none text-right leading-relaxed">
          <strong className="text-mar-forte">{enderecoSite()}</strong>
          <br />
          Criado para o 1º Hackathon Tech Girls · Saúde Pública (2026)
          <br />
          Desenvolvido por Larissa (@mewmewdevart)
        </p>
      </div>
    </footer>
  );
}
