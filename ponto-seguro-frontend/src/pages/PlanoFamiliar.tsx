import { Plus, Printer } from 'lucide-react';
import type { Contexto } from '../app/contexto';
import { Botao } from '../components/atoms/Botao';
import { AreaTexto, Entrada } from '../components/atoms/Campos';
import { BotaoOuvir } from '../components/molecules/BotaoOuvir';
import { Campo } from '../components/molecules/Campo';
import { Fala } from '../components/molecules/Fala';
import { Fonte } from '../components/molecules/Fonte';
import { BlocoPlano } from '../components/organisms/BlocoPlano';
import { FolhaImpressao } from '../components/organisms/FolhaImpressao';
import { ItemFormulario } from '../components/organisms/ItemFormulario';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { linkOficial } from '../data/defesaCivil';
import { REVISADO_EM } from '../data/guias';
import { mascaraTelefone, uid } from '../lib/format';
import { postosPorDistancia, secoesPlano } from '../lib/plano';
import { acoes } from '../lib/store';
import { avisar } from '../lib/toast';
import type { Contato, PlanoFamiliar as Plano, Responsabilidade } from '../lib/types';

export function PlanoFamiliar({ estado, perfil, municipio }: Contexto) {
  const plano = estado.plano;
  const secoes = secoesPlano(plano);
  const salvar = (parcial: Partial<Plano>) => acoes.salvarPlano({ ...plano, ...parcial });
  const postos = postosPorDistancia(perfil, municipio);
  const oficial = linkOficial(perfil.endereco.uf, { planoFamiliar: true });
  const abrigo = postos.find((p) => p.tipo === 'Abrigo');
  const urgencia = postos.find((p) => p.aberto24h);

  const removerComDesfazer = (parcial: Partial<Plano>, oQue: string) => {
    const anterior = plano;
    salvar(parcial);
    avisar(`${oQue} removido.`, { tipo: 'info', acao: { rotulo: 'Desfazer', fn: () => acoes.salvarPlano(anterior) } });
  };

  const mudarContato = (id: string, campo: keyof Contato, valor: string) =>
    salvar({ contatos: plano.contatos.map((c) => (c.id === id ? { ...c, [campo]: valor } : c)) });
  const mudarCombinado = (id: string, campo: keyof Responsabilidade, valor: string) =>
    salvar({ responsabilidades: plano.responsabilidades.map((r) => (r.id === id ? { ...r, [campo]: valor } : r)) });

  const planoEmVoz = () => {
    const partes: string[] = [];
    const contatosValidos = plano.contatos.filter((c) => c.nome.trim() || c.telefone.trim());
    if (contatosValidos.length) {
      partes.push(
        `Contatos de emergência: ${contatosValidos
          .map((c) => [c.nome.trim(), c.relacao.trim(), c.telefone.trim()].filter(Boolean).join(', '))
          .join('. ')}.`,
      );
    }
    if (plano.pontoPerto.trim()) partes.push(`Lugar de encontro perto de casa: ${plano.pontoPerto.trim()}.`);
    if (plano.pontoLonge.trim()) partes.push(`Lugar de encontro fora do bairro: ${plano.pontoLonge.trim()}.`);
    if (plano.rotaSaida.trim()) partes.push(`Rota de saída: ${plano.rotaSaida.trim()}.`);
    const combinadosValidos = plano.responsabilidades.filter((r) => r.quem.trim() || r.cuidaDe.trim());
    if (combinadosValidos.length) {
      partes.push(
        `Quem cuida de quem: ${combinadosValidos
          .map((r) => (r.quem.trim() && r.cuidaDe.trim() ? `${r.quem.trim()} cuida de ${r.cuidaDe.trim()}` : r.quem.trim() || r.cuidaDe.trim()))
          .join('. ')}.`,
      );
    }
    if (plano.observacoes.trim()) partes.push(`Anotações: ${plano.observacoes.trim()}.`);
    return partes.length
      ? partes.join(' ')
      : 'O plano familiar ainda está vazio. Preencha os contatos de emergência, o lugar de encontro e quem cuida de quem.';
  };

  return (
    <ModeloPagina
      titulo="Plano familiar de emergência"
      subtitulo="Preencha com quem mora com você, imprima e cole na geladeira."
      voltar="inicio"
      acoes={
        <>
          <BotaoOuvir rotulo="Ouvir plano" texto={planoEmVoz} />
          <Botao variante="secundario" tamanho="pequeno" onClick={() => window.print()}>
            <Printer aria-hidden size={16} /> Imprimir plano
          </Botao>
        </>
      }
    >
      <div className="flex flex-col gap-5 print:hidden">
        <Fala pose="prancheta" tamanho={64} titulo="Combine hoje, com calma.">
          No susto, ninguém lembra telefone nem lugar de encontro. Preencha com todos juntos e combine quem ajuda quem.
        </Fala>
        <BlocoPlano
          id="pf-contatos"
          titulo="Contatos de emergência"
          feito={secoes.contatos}
          ajuda="Anote pelo menos 2 pessoas. Uma delas deve morar em outro bairro, porque o vizinho pode passar pelo mesmo problema."
        >
          {plano.contatos.length === 0 && <p className="text-tinta-2">Nenhum contato ainda.</p>}
          <ul className="flex flex-col gap-3">
            {plano.contatos.map((c, i) => (
              <ItemFormulario
                key={c.id}
                titulo={`Contato ${i + 1}`}
                rotuloRemover={`Remover contato ${c.nome || i + 1}`}
                onRemover={() => removerComDesfazer({ contatos: plano.contatos.filter((x) => x.id !== c.id) }, 'Contato')}
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  <Campo id={`cn-${c.id}`} rotulo="Nome">
                    <Entrada id={`cn-${c.id}`} value={c.nome} autoComplete="off" onChange={(e) => mudarContato(c.id, 'nome', e.target.value)} />
                  </Campo>
                  <Campo id={`cr-${c.id}`} rotulo="Quem é">
                    <Entrada id={`cr-${c.id}`} value={c.relacao} placeholder="Ex.: tia, vizinho" onChange={(e) => mudarContato(c.id, 'relacao', e.target.value)} />
                  </Campo>
                  <Campo id={`ct-${c.id}`} rotulo="Telefone">
                    <Entrada
                      id={`ct-${c.id}`}
                      type="tel"
                      inputMode="tel"
                      value={c.telefone}
                      autoComplete="off"
                      placeholder="(00) 90000-0000"
                      onChange={(e) => mudarContato(c.id, 'telefone', mascaraTelefone(e.target.value))}
                    />
                  </Campo>
                </div>
              </ItemFormulario>
            ))}
          </ul>
          <Botao
            variante="tracejado"
            onClick={() => {
              salvar({ contatos: [...plano.contatos, { id: uid(), nome: '', relacao: '', telefone: '' }] });
              avisar('Contato adicionado.', { tipo: 'info' });
            }}
          >
            <Plus aria-hidden size={18} /> Adicionar contato
          </Botao>
        </BlocoPlano>

        <BlocoPlano id="pf-encontro" titulo="Lugar de encontro" feito={secoes.encontro} ajuda="Se a família se perder, todos sabem para onde ir.">
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo id="perto" rotulo="Perto de casa">
              <Entrada id="perto" value={plano.pontoPerto} placeholder="Ex.: praça da esquina" onChange={(e) => salvar({ pontoPerto: e.target.value })} />
            </Campo>
            <Campo id="longe" rotulo="Fora do bairro">
              <Entrada id="longe" value={plano.pontoLonge} placeholder="Ex.: casa de um parente em área alta" onChange={(e) => salvar({ pontoLonge: e.target.value })} />
            </Campo>
          </div>
          {abrigo && !plano.pontoLonge && (
            <button
              type="button"
              onClick={() => {
                salvar({ pontoLonge: `${abrigo.nome} — ${abrigo.endereco}` });
                avisar(`Lugar de encontro preenchido com ${abrigo.nome}.`, { acao: { rotulo: 'Desfazer', fn: () => salvar({ pontoLonge: '' }) } });
              }}
              className="flex items-center justify-between gap-3 rounded-md bg-mar-suave px-4 py-3 text-left text-mar-forte hover:bg-mar-borda/50"
            >
              <span>
                Sugestão: usar o abrigo mais perto, <strong>{abrigo.nome}</strong>
              </span>
              <Plus aria-hidden size={16} className="flex-none" />
            </button>
          )}
          <Campo id="rota" rotulo="Rota de saída">
            <AreaTexto id="rota" rows={3} value={plano.rotaSaida} placeholder="Por onde sair, sem passar por rua que alaga ou perto de morro" onChange={(e) => salvar({ rotaSaida: e.target.value })} />
          </Campo>
        </BlocoPlano>

        <BlocoPlano
          id="pf-quem"
          titulo="Quem cuida de quem"
          feito={secoes.quem}
          ajuda="Escolha quem ajuda cada idoso, criança, pessoa com deficiência e bicho de estimação."
        >
          {plano.responsabilidades.length === 0 && <p className="text-tinta-2">Ninguém escolhido ainda.</p>}
          <ul className="flex flex-col gap-3">
            {plano.responsabilidades.map((r, i) => (
              <ItemFormulario
                key={r.id}
                titulo={`Combinado ${i + 1}`}
                rotuloRemover={`Remover combinado ${i + 1}`}
                onRemover={() => removerComDesfazer({ responsabilidades: plano.responsabilidades.filter((x) => x.id !== r.id) }, 'Combinado')}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <Campo id={`rq-${r.id}`} rotulo="Quem">
                    <Entrada id={`rq-${r.id}`} value={r.quem} placeholder="Ex.: Ana" onChange={(e) => mudarCombinado(r.id, 'quem', e.target.value)} />
                  </Campo>
                  <Campo id={`rc-${r.id}`} rotulo="Cuida de">
                    <Entrada id={`rc-${r.id}`} value={r.cuidaDe} placeholder="Ex.: a avó e os remédios dela" onChange={(e) => mudarCombinado(r.id, 'cuidaDe', e.target.value)} />
                  </Campo>
                </div>
              </ItemFormulario>
            ))}
          </ul>
          <Botao
            variante="tracejado"
            onClick={() => {
              salvar({ responsabilidades: [...plano.responsabilidades, { id: uid(), quem: '', cuidaDe: '' }] });
              avisar('Combinado adicionado.', { tipo: 'info' });
            }}
          >
            <Plus aria-hidden size={18} /> Adicionar combinado
          </Botao>
        </BlocoPlano>

        <BlocoPlano id="pf-obs" titulo="Anotações" feito={false}>
          <Campo id="obs" rotulo="Algo que todos precisam saber">
            <AreaTexto id="obs" rows={3} value={plano.observacoes} placeholder="Ex.: a avó usa bengala e precisa de ajuda na escada" onChange={(e) => salvar({ observacoes: e.target.value })} />
          </Campo>
        </BlocoPlano>

        <Fonte
          fontes={['Defesa Civil do Estado de São Paulo, SP Sempre Alerta: Plano familiar de emergência']}
          revisado={REVISADO_EM}
          urlOficial={oficial.url}
          rotuloOficial={oficial.rotulo}
        />
      </div>

      <FolhaImpressao plano={plano} cidade={municipio.nome} urgencia={urgencia} />
    </ModeloPagina>
  );
}
