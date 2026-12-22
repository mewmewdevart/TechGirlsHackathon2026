import { Loader2, MapPin, Pencil, Search, WifiOff } from 'lucide-react';
import { Carregando, Osso } from '../atoms/Esqueleto';
import type { useEnderecoPorCep, SituacaoBusca } from '../../hooks/useEnderecoPorCep';
import { enderecoCurto, soDigitos, UFS } from '../../lib/local';
import { Botao } from '../atoms/Botao';
import { Entrada, Selecao } from '../atoms/Campos';
import { BlocoPergunta } from '../molecules/BlocoPergunta';
import { Campo } from '../molecules/Campo';

const MENSAGEM: Partial<Record<SituacaoBusca, string>> = {
  'nao-achou': 'Não achei esse CEP. Confira os números ou escreva o nome da cidade abaixo.',
  'sem-conexao': 'Sem internet agora. Escreva o nome da cidade e escolha o estado abaixo.',
};

export type CampoEndereco = 'cep' | 'cidade' | 'uf';

export function PerguntaEndereco({ estado, invalido, erroId, titulo = 'Onde você mora?', ajudaCep = 'Usamos o CEP só para saber a cidade e os riscos da região.' }: {
  estado: ReturnType<typeof useEnderecoPorCep>;
  titulo?: string;
  ajudaCep?: string;
  /** Campo com erro: recebe aria-invalid e aponta para a mensagem de erro. */
  invalido?: CampoEndereco | null;
  erroId?: string;
}) {
  const erro = (campo: CampoEndereco) =>
    invalido === campo ? { 'aria-invalid': true as const, 'aria-errormessage': erroId } : {};
  const { cep, endereco, busca, manual, achou, mudarCep, mudarCampo, procurarDeNovo, abrirManual } = estado;

  return (
    <BlocoPergunta numero={1} titulo={titulo}>
      <Campo
        id="cep"
        rotulo="CEP"
        ajuda={
          <>
            {ajudaCep}{' '}
            <button type="button" onClick={abrirManual} className="inline-block min-h-8 font-bold text-mar-forte underline">
              Não sei meu CEP
            </button>
          </>
        }
      >
        <div className="flex gap-2">
          <Entrada
            id="cep"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            value={cep}
            onChange={(e) => mudarCep(e.target.value)}
            aria-describedby={invalido === 'cep' && erroId ? `cep-status ${erroId}` : 'cep-status'}
            {...erro('cep')}
            maxLength={9}
            className="text-lg tracking-wider"
          />
          <Botao variante="secundario" onClick={procurarDeNovo} disabled={soDigitos(cep).length !== 8 || busca === 'buscando'}>
            {busca === 'buscando' ? <Loader2 aria-hidden size={18} className="animate-spin" /> : <Search aria-hidden size={18} />} Buscar
          </Botao>
        </div>
      </Campo>

      <div id="cep-status" aria-live="polite">
        {busca === 'buscando' && (
          <Carregando texto="Procurando o endereço…" className="flex items-center gap-3 rounded-md bg-mar-suave p-3">
            <Osso claro className="size-5 flex-none rounded-full" />
            <span className="flex flex-1 flex-col gap-1.5">
              <Osso claro className="h-4 w-3/4" />
              <Osso claro className="h-3 w-1/3" />
            </span>
          </Carregando>
        )}
        {achou && (
          <div className="flex items-center gap-3 rounded-md bg-mar-suave p-3">
            <MapPin aria-hidden size={20} className="flex-none text-mar-forte" />
            <span className="flex min-w-0 flex-1 flex-col">
              <strong>{enderecoCurto(endereco)}</strong>
              {endereco.rua && <span className="text-sm text-tinta-2">{endereco.rua}</span>}
            </span>
            <Botao variante="fantasma" tamanho="pequeno" onClick={abrirManual}>
              <Pencil aria-hidden size={16} /> Corrigir
            </Botao>
          </div>
        )}
        {MENSAGEM[busca] && (
          <p className="flex items-start gap-2 rounded-md bg-alerta-suave px-3 py-2.5 text-sm">
            {busca === 'sem-conexao' && <WifiOff aria-hidden size={16} className="mt-0.5 flex-none" />} {MENSAGEM[busca]}
          </p>
        )}
      </div>

      {manual && (
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <Campo id="cidade" rotulo="Cidade">
            <Entrada id="cidade" autoComplete="address-level2" {...erro('cidade')} aria-describedby={invalido === 'cidade' ? erroId : undefined} value={endereco.cidade} onChange={(e) => mudarCampo('cidade', e.target.value)} />
          </Campo>
          <Campo id="uf" rotulo="Estado">
            <Selecao id="uf" {...erro('uf')} aria-describedby={invalido === 'uf' ? erroId : undefined} value={endereco.uf} onChange={(e) => mudarCampo('uf', e.target.value)}>
              <option value="">Escolha</option>
              {UFS.map((u) => (
                <option key={u.uf} value={u.uf}>{u.nome}</option>
              ))}
            </Selecao>
          </Campo>
          <Campo id="bairro" rotulo="Bairro" opcional className="sm:col-span-2">
            <Entrada id="bairro" value={endereco.bairro} onChange={(e) => mudarCampo('bairro', e.target.value)} />
          </Campo>
        </div>
      )}
    </BlocoPergunta>
  );
}
