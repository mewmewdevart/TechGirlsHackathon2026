import type { Estado } from '../lib/types';
import { ESTADO_INICIAL } from '../lib/store';

export function familiaExemplo(): Estado {
  const hoje = new Date();
  const criado = new Date(hoje);
  criado.setDate(hoje.getDate() - 6);
  return {
    ...ESTADO_INICIAL,
    perfil: {
      endereco: { cep: '', rua: 'Rua das Palmeiras (fictícia)', bairro: 'Beira-Rio', cidade: 'Vale das Águas', uf: 'RS' },
      regiao: 'Sul',
      municipioId: 'vale-das-aguas',
      pessoas: 4,
      membros: { idoso: 1, crianca: 1, cronico: 1, pet: 1 },
      areaDeRisco: 'sim',
      criadoEm: criado.toISOString(),
    },
    tarefasFeitas: {
      'alertas-sms': criado.toISOString(),
      contatos: criado.toISOString(),
      'idoso-checagem': criado.toISOString(),
    },
    kitTenho: { lanterna: true, docs: true, radio: true, 'primeiros-socorros': true, capa: true },
    plano: {
      contatos: [
        { id: 'c1', nome: 'Tia Rosa (fictícia)', relacao: 'Tia, mora no Jardim Primavera', telefone: '(00) 90000-0001' },
        { id: 'c2', nome: 'Seu Jorge (fictício)', relacao: 'Vizinho', telefone: '(00) 90000-0002' },
      ],
      pontoPerto: 'Praça da igreja, na esquina de casa',
      pontoLonge: 'Casa da Tia Rosa, Jardim Primavera',
      rotaSaida: 'Subir pela Rua das Palmeiras até o Centro. Não usar a ponte da Beira-Rio.',
      responsabilidades: [
        { id: 'r1', quem: 'Ana (mãe)', cuidaDe: 'Vó Lúcia e os remédios dela' },
        { id: 'r2', quem: 'Carlos (pai)', cuidaDe: 'Pedro (8 anos) e a cachorra Pipoca' },
      ],
      observacoes: 'Vó Lúcia usa bengala e precisa de ajuda na escada.',
    },
  };
}
