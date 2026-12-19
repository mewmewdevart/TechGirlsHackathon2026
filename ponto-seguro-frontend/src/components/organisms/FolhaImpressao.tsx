import type { ReactNode } from 'react';
import { NUMEROS_EMERGENCIA } from '../../data/guias';
import { dataLonga } from '../../lib/format';
import type { PostoComDistancia } from '../../lib/plano';
import type { PlanoFamiliar } from '../../lib/types';

function Parte({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="break-inside-avoid">
      <h3 className="mb-1.5 text-sm font-bold tracking-wide text-mar-forte uppercase">{titulo}</h3>
      {children}
    </div>
  );
}

export function FolhaImpressao({ plano, cidade, urgencia }: { plano: PlanoFamiliar; cidade: string; urgencia?: PostoComDistancia }) {
  return (
    <article aria-label="Prévia da versão impressa" className="rounded-cartao border-2 border-dashed border-borda-forte bg-white p-5 sm:p-6 print:border-0 print:p-0">
      <h2 className="text-2xl">Plano de emergência da família</h2>
      <p className="mt-1 text-tinta-2">
        {cidade} · impresso em {dataLonga(new Date())}
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 print:grid-cols-2">
        <Parte titulo="Números de emergência e alertas">
          <ul>
            {NUMEROS_EMERGENCIA.map((n) => (
              <li key={n.numero}>
                <strong>{n.numero}</strong> {n.nome}
              </li>
            ))}
            <li>
              <strong>40199</strong> SMS Defesa Civil (envie seu CEP)
            </li>
          </ul>
        </Parte>
        <Parte titulo="Contatos">
          <ul>
            {plano.contatos.filter((c) => c.nome || c.telefone).map((c) => (
              <li key={c.id}>
                <strong>{c.nome}</strong>
                {c.relacao && ` (${c.relacao})`} — {c.telefone}
              </li>
            ))}
          </ul>
        </Parte>
        <Parte titulo="Pontos de encontro">
          <p><strong>Perto:</strong> {plano.pontoPerto || '—'}</p>
          <p><strong>Fora do bairro:</strong> {plano.pontoLonge || '—'}</p>
          <p><strong>Rota de saída:</strong> {plano.rotaSaida || '—'}</p>
        </Parte>
        <Parte titulo="Quem cuida de quem">
          <ul>
            {plano.responsabilidades.filter((r) => r.quem).map((r) => (
              <li key={r.id}>
                <strong>{r.quem}</strong> → {r.cuidaDe}
              </li>
            ))}
          </ul>
        </Parte>
        {urgencia && (
          <Parte titulo="Atendimento 24h mais perto">
            <p>
              {urgencia.nome} — {urgencia.endereco} — {urgencia.telefone}
            </p>
          </Parte>
        )}
        {plano.observacoes && (
          <Parte titulo="Observações">
            <p>{plano.observacoes}</p>
          </Parte>
        )}
      </div>
    </article>
  );
}
