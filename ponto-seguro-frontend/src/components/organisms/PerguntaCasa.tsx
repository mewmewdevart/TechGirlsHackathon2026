import { NOME_MEMBRO, ORDEM_MEMBROS } from '../../lib/format';
import type { MembroTipo } from '../../lib/types';
import { BlocoPergunta } from '../molecules/BlocoPergunta';
import { ChipEscolha } from '../molecules/ChipEscolha';
import { Contador } from '../molecules/Contador';
import { Segmentado } from '../molecules/Segmentado';

/** Bicho de estimação tem pergunta própria: não é uma pessoa da casa. */
const MEMBROS_PESSOAS = ORDEM_MEMBROS.filter((t) => t !== 'pet');

export function PerguntaCasa({
  pessoas,
  minimo,
  membros,
  onMudarPessoas,
  onMudarMembros,
  rotuloPessoas = 'Pessoas, contando você',
  perguntaPet = 'Tem bicho de estimação em casa?',
}: {
  rotuloPessoas?: string;
  perguntaPet?: string;
  pessoas: number;
  minimo: number;
  membros: Partial<Record<MembroTipo, number>>;
  onMudarPessoas: (n: number) => void;
  onMudarMembros: (novo: Partial<Record<MembroTipo, number>>) => void;
}) {
  const alternarMembro = (tipo: MembroTipo) => {
    const novo = { ...membros };
    if (novo[tipo]) delete novo[tipo];
    else novo[tipo] = 1;
    onMudarMembros(novo);
  };

  return (
    <BlocoPergunta numero={2} titulo="Quem mora na casa?">
      <Contador id="pessoas" valor={pessoas} min={minimo} max={20} rotulo={rotuloPessoas} onChange={onMudarPessoas} />
      <p className="text-tinta-2">
        Tem alguém que precisa de cuidado especial? Toque em quem tiver. <span className="text-tinta-3">(opcional)</span>
      </p>
      <ul className="flex flex-wrap gap-2">
        {MEMBROS_PESSOAS.map((tipo) => (
          <li key={tipo}>
            <ChipEscolha marcado={Boolean(membros[tipo])} onClick={() => alternarMembro(tipo)}>
              {NOME_MEMBRO[tipo].singular}
            </ChipEscolha>
          </li>
        ))}
      </ul>
      {MEMBROS_PESSOAS.some((t) => membros[t]) && (
        <div className="flex flex-col gap-3 rounded-md bg-areia-2/60 p-3">
          {MEMBROS_PESSOAS.filter((t) => membros[t]).map((tipo) => (
            <Contador
              key={tipo}
              id={`membro-${tipo}`}
              valor={membros[tipo] ?? 1}
              min={1}
              max={20}
              rotulo={`${NOME_MEMBRO[tipo].plural} (${NOME_MEMBRO[tipo].ajuda})`}
              unidade={[NOME_MEMBRO[tipo].singular.toLowerCase(), NOME_MEMBRO[tipo].plural.toLowerCase()]}
              onChange={(n) => onMudarMembros({ ...membros, [tipo]: n })}
            />
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2 border-t border-borda/70 pt-3.5">
        <p aria-hidden className="font-bold">{perguntaPet}</p>
        <Segmentado
          nome="pet"
          rotulo={perguntaPet}
          opcoes={[{ valor: 'sim', rotulo: 'Sim' }, { valor: 'nao', rotulo: 'Não' }]}
          valor={membros.pet ? 'sim' : 'nao'}
          onChange={(v) => {
            const novo = { ...membros };
            if (v === 'sim') novo.pet = 1;
            else delete novo.pet;
            onMudarMembros(novo);
          }}
        />
      </div>
    </BlocoPergunta>
  );
}
