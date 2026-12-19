import { Backpack, ListChecks, Users } from 'lucide-react';
import { porcentagem } from '../../lib/plano';
import { BotaoStatus } from '../molecules/BotaoStatus';

export function ResumoCasa({ feitas, totalTarefas, noKit, totalKit, pessoas, faltaFamilia, missaoFeita }: {
  feitas: number;
  totalTarefas: number;
  noKit: number;
  totalKit: number;
  pessoas: number;
  faltaFamilia: number;
  missaoFeita: boolean;
}) {
  return (
    <section aria-labelledby="preparo-titulo" className="flex flex-col gap-3">
      <h2 id="preparo-titulo" className="text-xl">Sua casa está pronta?</h2>
      <ul className="flex flex-col gap-3">
        <li>
          <BotaoStatus rota="preparo" icone={ListChecks} cor="bg-mar-suave text-mar-forte" titulo="Passos" detalhe={`${feitas} de ${totalTarefas} feitos`} valor={porcentagem(feitas, totalTarefas)} />
        </li>
        <li>
          <BotaoStatus
            rota="kit"
            icone={Backpack}
            cor="bg-pessego-suave text-alerta"
            titulo="Mochila de emergência"
            detalhe={`${noKit} de ${totalKit} itens · para ${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'}`}
            valor={porcentagem(noKit, totalKit)}
          />
        </li>
        <li>
          <BotaoStatus
            rota="plano"
            icone={Users}
            cor="bg-mato-suave text-mato"
            titulo="Plano familiar"
            detalhe={faltaFamilia === 0 ? 'Contatos, encontro e quem cuida de quem' : `Falta${faltaFamilia > 1 ? 'm' : ''} ${faltaFamilia} de 3 partes`}
            valor={porcentagem(3 - faltaFamilia, 3)}
          />
        </li>
      </ul>
      {missaoFeita && <p className="text-sm text-tinta-2">Missão da semana feita. A próxima aparece na segunda-feira.</p>}
    </section>
  );
}
