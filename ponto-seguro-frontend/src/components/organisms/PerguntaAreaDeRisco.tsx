import { perguntaAreaDeRisco } from '../../lib/local';
import type { Perfil, Regiao } from '../../lib/types';
import { BlocoPergunta } from '../molecules/BlocoPergunta';
import { Segmentado } from '../molecules/Segmentado';

const OPCOES_AREA_RISCO = [
  { valor: 'sim', rotulo: 'Sim' },
  { valor: 'nao', rotulo: 'Não' },
  { valor: 'nao-sei', rotulo: 'Não sei' },
] as const;

export function PerguntaAreaDeRisco({
  regiao,
  valor,
  erro,
  onChange,
}: {
  regiao: Regiao | undefined;
  valor: Perfil['areaDeRisco'] | null;
  erro: boolean;
  onChange: (v: Perfil['areaDeRisco']) => void;
}) {
  return (
    <BlocoPergunta numero={3} titulo={perguntaAreaDeRisco(regiao)}>
      <Segmentado
        nome="risco"
        rotulo="Área de risco"
        opcoes={[...OPCOES_AREA_RISCO]}
        valor={valor}
        onChange={onChange}
      />
      {valor === 'nao-sei' && (
        <p className="text-tinta-2">Tudo bem. O primeiro passo do seu plano vai ser ligar 199 e perguntar à Defesa Civil.</p>
      )}
      {erro && (
        <p role="alert" className="rounded-md bg-perigo-suave px-4 py-3 font-bold text-perigo-forte">
          Escolha uma resposta. Se não souber, toque em "Não sei".
        </p>
      )}
    </BlocoPergunta>
  );
}
