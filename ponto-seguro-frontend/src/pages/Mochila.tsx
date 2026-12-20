import { useState } from 'react';
import { CheckCircle2, Printer } from 'lucide-react';
import type { Contexto } from '../app/contexto';
import { Botao } from '../components/atoms/Botao';
import { Cartao } from '../components/atoms/Cartao';
import { Mascote } from '../components/atoms/Mascote';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { Instrucao } from '../components/molecules/Instrucao';
import { Progresso } from '../components/molecules/Progresso';
import { SaibaMais } from '../components/molecules/SaibaMais';
import { Segmentado } from '../components/molecules/Segmentado';
import { CategoriaKit } from '../components/organisms/CategoriaKit';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { agruparKit, gerarKit, pessoasNaCasa, porcentagem } from '../lib/plano';
import { acoes } from '../lib/store';
import { avisar } from '../lib/toast';

type Filtro = 'todos' | 'falta' | 'tenho';

export function Mochila({ estado, perfil, municipio }: Contexto) {
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const itens = gerarKit(perfil, municipio);
  const tenho = itens.filter((i) => estado.kitTenho[i.id]).length;
  const pessoas = pessoasNaCasa(perfil);
  const gratisFaltando = itens.filter((i) => i.gratis && !estado.kitTenho[i.id]).length;

  const marcar = (id: string) => {
    const jaTinha = Boolean(estado.kitTenho[id]);
    const item = itens.find((i) => i.id === id);
    acoes.alternarKit(id);
    const desfazer = { rotulo: 'Desfazer', fn: () => acoes.alternarKit(id) };
    if (!jaTinha && tenho + 1 === itens.length) {
      avisar('Mochila completa! Guarde num lugar alto e fácil de pegar.', { acao: desfazer });
    } else if (!jaTinha) {
      avisar(item ? `Na mochila: ${item.nome}` : 'Item marcado na mochila.', { acao: desfazer });
    } else {
      avisar(item ? `Removido da mochila: ${item.nome}` : 'Item desmarcado da mochila.', { tipo: 'info', acao: desfazer });
    }
  };

  const faltamEmVoz = () => {
    const faltam = itens.filter((i) => !estado.kitTenho[i.id]);
    return faltam.length ? `Faltam ${faltam.length} itens: ${faltam.map((i) => i.nome).join(', ')}.` : 'A mochila está completa. Guarde num lugar alto, perto da porta.';
  };

  const visivel = (id: string) => (filtro === 'todos' ? true : filtro === 'tenho' ? Boolean(estado.kitTenho[id]) : !estado.kitTenho[id]);

  return (
    <ModeloPagina
      titulo="Mochila de emergência"
      voltar="inicio"
      subtitulo={`Para ${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'}, por 3 dias.`}
      acoes={
        <>
          <BotaoOuvir rotulo="Ouvir o que falta" texto={faltamEmVoz} />
          <Botao variante="secundario" tamanho="pequeno" onClick={() => window.print()}>
            <Printer aria-hidden size={16} /> Imprimir lista
          </Botao>
        </>
      }
    >
      {tenho === itens.length ? (
        <Instrucao tom="ok">Mochila completa. Guarde num lugar alto, perto da porta, e troque a água a cada 6 meses.</Instrucao>
      ) : gratisFaltando > 0 ? (
        <Instrucao>
          Comece pelos <strong>{gratisFaltando} itens que não custam nada</strong>, marcados com “de graça”. O resto pode ser comprado aos poucos.
        </Instrucao>
      ) : (
        <Instrucao>Faltam {itens.length - tenho} itens. Pode juntar aos poucos, um por compra do mês.</Instrucao>
      )}

      <Cartao className="sticky top-18 z-20 flex flex-col gap-4 print:hidden">
        <Progresso valor={porcentagem(tenho, itens.length)} rotulo={`Você já tem ${tenho} de ${itens.length} itens`} />
        <Segmentado
          nome="filtro-kit"
          rotulo="Filtrar itens"
          valor={filtro}
          onChange={setFiltro}
          opcoes={[
            { valor: 'todos', rotulo: <>Todos <span className="opacity-75">{itens.length}</span></> },
            { valor: 'falta', rotulo: <>Falta <span className="opacity-75">{itens.length - tenho}</span></> },
            { valor: 'tenho', rotulo: <>Já tenho <span className="opacity-75">{tenho}</span></> },
          ]}
        />
      </Cartao>

      {agruparKit(itens).map(([categoria, lista]) => {
        const visiveis = lista.filter((i) => visivel(i.id));
        if (visiveis.length === 0) return null;
        return <CategoriaKit key={categoria} categoria={categoria} itens={lista} visiveis={visiveis} tenho={estado.kitTenho} onAlternar={marcar} />;
      })}

      {filtro === 'falta' && tenho === itens.length && (
        <Cartao className="flex items-center gap-2 font-bold text-mato">
          <CheckCircle2 aria-hidden /> Nada faltando!
        </Cartao>
      )}
      {filtro === 'tenho' && tenho === 0 && (
        <Cartao className="flex flex-col items-center gap-1 text-center">
          <Mascote pose="pensando" tamanho={96} />
          <span className="text-xs font-bold tracking-wide text-mar-forte">A Capi pergunta:</span>
          <strong>O que você já tem em casa?</strong>
          <span className="text-tinta-2">Nenhum item marcado ainda. Toque nos itens que você já tem.</span>
        </Cartao>
      )}

      <SaibaMais rotulo="Dicas para guardar a mochila">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-tinta-2">
          <li>Deixe num lugar alto e fácil de pegar.</li>
          <li>Troque a água a cada 6 meses.</li>
          <li>Veja se a comida e os remédios não venceram.</li>
          <li>O app não indica remédio nem dose. Pergunte no posto de saúde.</li>
        </ul>
      </SaibaMais>
    </ModeloPagina>
  );
}
