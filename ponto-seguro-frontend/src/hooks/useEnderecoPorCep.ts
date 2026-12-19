import { useRef, useState } from 'react';
import { buscarCep, mascaraCep, soDigitos } from '../lib/local';
import type { Endereco } from '../lib/types';

export type SituacaoBusca = 'parado' | 'buscando' | 'achou' | 'nao-achou' | 'sem-conexao';

const VAZIO: Endereco = { cep: '', rua: '', bairro: '', cidade: '', uf: '' };

export function useEnderecoPorCep(inicial?: Endereco) {
  const [cep, setCep] = useState(inicial?.cep ? mascaraCep(inicial.cep) : '');
  const [endereco, setEndereco] = useState<Endereco>(inicial ?? VAZIO);
  const [busca, setBusca] = useState<SituacaoBusca>(inicial?.cidade ? 'achou' : 'parado');
  const [manual, setManual] = useState(false);
  const ultimaBusca = useRef('');

  const procurar = async (valor: string, forcar = false) => {
    const digitos = soDigitos(valor);
    if (digitos.length !== 8 || (!forcar && digitos === ultimaBusca.current)) return;
    ultimaBusca.current = digitos;
    setBusca('buscando');
    const resposta = await buscarCep(digitos);
    if (digitos !== ultimaBusca.current) return;
    if (resposta.ok) {
      setEndereco(resposta.endereco);
      setBusca('achou');
      setManual(false);
    } else {
      setEndereco((e) => ({ ...e, cep: digitos }));
      setBusca(resposta.motivo === 'sem-conexao' ? 'sem-conexao' : 'nao-achou');
      setManual(true);
    }
  };

  const mudarCep = (valor: string) => {
    const mascarado = mascaraCep(valor);
    setCep(mascarado);
    if (soDigitos(mascarado).length === 8) void procurar(mascarado);
    else if (busca === 'achou' && !manual) {
      setBusca('parado');
      ultimaBusca.current = '';
    }
  };

  const mudarCampo = (campo: keyof Endereco, valor: string) =>
    setEndereco((e) => ({ ...e, [campo]: valor, ...(campo === 'cidade' || campo === 'uf' ? { ibge: undefined } : {}) }));

  return {
    cep,
    endereco,
    busca,
    manual,
    achou: busca === 'achou' && !manual && Boolean(endereco.cidade),
    mudarCep,
    mudarCampo,
    procurarDeNovo: () => void procurar(cep, true),
    abrirManual: () => setManual(true),
  };
}
