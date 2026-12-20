import { describe, expect, it } from 'vitest';
import {
  distanciaKm,
  gerarKit,
  gerarTarefas,
  moraEmAreaDeRisco,
  pessoasNaCasa,
  postosPorDistancia,
  riscosOrdenados,
  alertaVencido,
  LIMITE_AGORA,
  minimoDePessoas,
  organizarPassos,
  prioridadeTarefa,
  semanaDe,
} from '../src/lib/plano';
import {
  MUNICIPIOS_EXEMPLO,
  RISCOS_POR_REGIAO,
  UFS,
  buscarCep,
  ehExemplo,
  enderecoCurto,
  linkMapa,
  localDoPerfil,
  mascaraCep,
  perguntaAreaDeRisco,
  regiaoDaUf,
} from '../src/lib/local';
import { ESTADO_INICIAL, exportarCopia, importarCopia, normalizar } from '../src/lib/store';
import type { Perfil, Regiao } from '../src/lib/types';

function perfilReal(regiao: Regiao, extra: Partial<Perfil> = {}): Perfil {
  return {
    endereco: { cep: '01001000', rua: 'Praça da Sé', bairro: 'Sé', cidade: 'Cidade Teste', uf: 'SP' },
    regiao,
    pessoas: 3,
    membros: {},
    areaDeRisco: 'nao',
    criadoEm: '2026-12-16T12:00:00.000Z',
    ...extra,
  };
}

function perfilExemplo(municipioId: string, bairro = 'Centro', extra: Partial<Perfil> = {}): Perfil {
  const m = MUNICIPIOS_EXEMPLO.find((x) => x.id === municipioId)!;
  return perfilReal(m.regiao, { municipioId, endereco: { cep: '', rua: '', bairro, cidade: m.nome, uf: '' }, ...extra });
}

const respostaJson = (corpo: unknown, status = 200) =>
  (async () => new Response(JSON.stringify(corpo), { status })) as unknown as typeof fetch;

describe('CEP', () => {
  it('formata enquanto digita', () => {
    expect(mascaraCep('01001')).toBe('01001');
    expect(mascaraCep('01001000')).toBe('01001-000');
    expect(mascaraCep('01.001-000 extra 99')).toBe('01001-000');
  });

  it('não consulta CEP incompleto', async () => {
    let chamou = false;
    const r = await buscarCep('0100', (async () => { chamou = true; return new Response('{}'); }) as unknown as typeof fetch);
    expect(r).toEqual({ ok: false, motivo: 'invalido' });
    expect(chamou).toBe(false);
  });

  it('transforma a resposta do ViaCEP em endereço e região', async () => {
    const r = await buscarCep('01001-000', respostaJson({ cep: '01001-000', logradouro: 'Praça da Sé', bairro: 'Sé', localidade: 'São Paulo', uf: 'SP' }));
    expect(r).toEqual({
      ok: true,
      regiao: 'Sudeste',
      endereco: { cep: '01001000', rua: 'Praça da Sé', bairro: 'Sé', cidade: 'São Paulo', uf: 'SP' },
    });
  });

  it('avisa quando o CEP não existe', async () => {
    expect(await buscarCep('99999999', respostaJson({ erro: 'true' }))).toEqual({ ok: false, motivo: 'nao-encontrado' });
  });

  it('sem internet, pede para preencher à mão', async () => {
    const semRede = (async () => { throw new TypeError('Failed to fetch'); }) as unknown as typeof fetch;
    expect(await buscarCep('01001000', semRede)).toEqual({ ok: false, motivo: 'sem-conexao' });
  });

  it('todo estado tem região, e toda região tem riscos', () => {
    expect(UFS).toHaveLength(27);
    expect(regiaoDaUf('rs')).toBe('Sul');
    expect(regiaoDaUf('AM')).toBe('Norte');
    expect(regiaoDaUf('XX')).toBeUndefined();
    for (const riscos of Object.values(RISCOS_POR_REGIAO)) expect(riscos.length).toBeGreaterThan(2);
  });

  it('monta o link do mapa só com o CEP, sem dados pessoais', () => {
    const url = linkMapa('UBS posto de saúde', perfilReal('Sudeste').endereco);
    expect(url).toContain('google.com/maps/search/');
    expect(decodeURIComponent(url)).toContain('perto de 01001-000');
    expect(decodeURIComponent(url)).not.toContain('Praça');
  });
});

describe('lugar do plano', () => {
  it('endereço real usa os riscos da região e não inventa postos', () => {
    const m = localDoPerfil(perfilReal('Nordeste'));
    expect(m.nome).toBe('Cidade Teste');
    expect(m.riscos).toBe(RISCOS_POR_REGIAO.Nordeste);
    expect(m.postos).toHaveLength(0);
    expect(postosPorDistancia(perfilReal('Nordeste'), m)).toEqual([]);
  });

  it('o exemplo fictício tem bairros e postos', () => {
    const p = perfilExemplo('vale-das-aguas');
    expect(ehExemplo(p)).toBe(true);
    expect(ehExemplo(perfilReal('Sul'))).toBe(false);
    expect(localDoPerfil(p).postos.length).toBeGreaterThan(0);
  });

  it('mostra o endereço curto sem partes vazias', () => {
    expect(enderecoCurto({ cep: '', rua: '', bairro: '', cidade: 'Recife', uf: 'PE' })).toBe('Recife – PE');
    expect(enderecoCurto({ cep: '', rua: '', bairro: 'Boa Vista', cidade: 'Recife', uf: 'PE' })).toBe('Boa Vista, Recife – PE');
  });
});

describe('pessoas na casa', () => {
  it('usa o número informado', () => {
    expect(pessoasNaCasa(perfilReal('Sul', { pessoas: 5, membros: { pet: 2 } }))).toBe(5);
  });
  it('nunca é menor que 1', () => {
    expect(pessoasNaCasa(perfilReal('Sul', { pessoas: 0 }))).toBe(1);
  });
  it('a água da mochila cresce com a casa (4 litros por pessoa por dia, 3 dias)', () => {
    const p = perfilReal('Sul', { pessoas: 3 });
    expect(gerarKit(p, localDoPerfil(p)).find((i) => i.id === 'agua')?.quantidadeTexto).toBe('36 litros');
  });
  it('inclui itens de animais só quando há animais', () => {
    const p = perfilReal('Sul');
    expect(gerarKit(p, localDoPerfil(p)).some((i) => i.id === 'racao')).toBe(false);
    const comPet = perfilReal('Sul', { membros: { pet: 1 } });
    expect(gerarKit(comPet, localDoPerfil(comPet)).some((i) => i.id === 'racao')).toBe(true);
  });
});

describe('passos', () => {
  const ids = (p: Perfil) => gerarTarefas(p, localDoPerfil(p)).map((t) => t.id);

  it('mudam conforme a região: enchente no Sul, seca no Nordeste', () => {
    expect(ids(perfilReal('Sul'))).toContain('rota-alta');
    expect(ids(perfilReal('Sul'))).not.toContain('carro-pipa');
    expect(ids(perfilReal('Nordeste'))).toContain('carro-pipa');
  });

  it('só mostram tarefas de bebê se houver bebê na casa', () => {
    expect(ids(perfilReal('Sul'))).not.toContain('bebe-kit');
    expect(ids(perfilReal('Sul', { membros: { bebe: 1 } }))).toContain('bebe-kit');
  });

  const vazio = { tarefasFeitas: {}, kitTenho: {}, plano: ESTADO_INICIAL.plano };
  const hoje = new Date('2026-12-19T12:00:00');

  it('ficam em ordem de prioridade, com a urgência mandando', () => {
    const p = perfilReal('Sudeste');
    const m = localDoPerfil(p);
    const notas = gerarTarefas(p, m, hoje).map((t) => prioridadeTarefa(t, p, m, hoje));
    expect([...notas].sort((a, b) => a - b)).toEqual(notas);
    const urgencias = gerarTarefas(p, m, hoje).map((t) => t.urgencia);
    expect([...urgencias].sort()).toEqual(urgencias);
  });

  it('o alerta da estação puxa o passo para cima dentro da mesma urgência', () => {
    // No Sudeste o El Niño reforça o calor: a garrafa de água passa na frente dos outros passos de urgência 1.
    const p = perfilReal('Sudeste');
    const m = localDoPerfil(p);
    expect(gerarTarefas(p, m, hoje)[0].id).toBe('garrafas');
    // Depois que o alerta vence, sai da frente: quem lidera é o risco alto da cidade (dengue).
    const semAlerta = gerarTarefas(p, m, new Date('2027-06-01T12:00:00')).map((t) => t.id);
    expect(semAlerta[0]).toBe('vistoria-aedes');
    expect(semAlerta.indexOf('garrafas')).toBeGreaterThan(semAlerta.indexOf('alertas-sms'));
  });

  it('nunca ficam atrasados: só "agora" (no máximo 3) e "depois"', () => {
    const p = perfilReal('Sul');
    const m = localDoPerfil(p);
    const daqui1Ano = new Date('2027-12-19T12:00:00');
    const passos = organizarPassos(p, m, vazio, daqui1Ano);
    expect(passos.filter((x) => x.situacao === 'agora')).toHaveLength(LIMITE_AGORA);
    expect(passos.every((x) => ['agora', 'depois'].includes(x.situacao))).toBe(true);
  });

  it('passos que se repetem voltam quando chega a hora', () => {
    const p = perfilReal('Sudeste');
    const m = localDoPerfil(p);
    const feitaEm = '2026-12-10T12:00:00.000Z';
    const estado = { ...vazio, tarefasFeitas: { 'vistoria-aedes': feitaEm } };
    const antes = organizarPassos(p, m, estado, new Date('2026-12-15T12:00:00')).find((x) => x.tarefa.id === 'vistoria-aedes')!;
    expect(antes.situacao).toBe('feita');
    expect(antes.repetirEm).toBeInstanceOf(Date);
    const depois = organizarPassos(p, m, estado, new Date('2026-12-18T12:00:00')).find((x) => x.tarefa.id === 'vistoria-aedes')!;
    expect(depois.situacao).toBe('repetir');
    expect(depois.feitaEm).toBe(feitaEm);
  });

  it('passos sem repetição ficam feitos para sempre', () => {
    const p = perfilReal('Sul');
    const estado = { ...vazio, tarefasFeitas: { 'alertas-sms': '2020-01-01T00:00:00.000Z' } };
    const passo = organizarPassos(p, localDoPerfil(p), estado, hoje).find((x) => x.tarefa.id === 'alertas-sms')!;
    expect(passo.situacao).toBe('feita');
  });

  it('marcar o cobertor na mochila conclui o passo dos agasalhos', () => {
    const p = perfilReal('Sul');
    const estado = { ...vazio, kitTenho: { cobertor: true } };
    const passo = organizarPassos(p, localDoPerfil(p), estado, hoje).find((x) => x.tarefa.id === 'agasalhos')!;
    expect(passo.situacao).toBe('feita');
  });

  it('"Não sei" sobre a área de risco põe a ligação para a Defesa Civil em primeiro, em qualquer região', () => {
    // Centro-Oeste não tem risco de deslizamento: antes, o passo nem aparecia.
    const naoSabe = perfilReal('Centro-Oeste', { areaDeRisco: 'nao-sei' });
    expect(gerarTarefas(naoSabe, localDoPerfil(naoSabe), hoje)[0].id).toBe('risco-encosta');
    const sabe = perfilReal('Centro-Oeste', { areaDeRisco: 'nao' });
    expect(ids(sabe)).not.toContain('risco-encosta');
    // Quem já respondeu que mora em área de risco não precisa perguntar de novo.
    const emRisco = perfilReal('Sudeste', { areaDeRisco: 'sim' });
    expect(ids(emRisco)).not.toContain('risco-encosta');
  });

  it('ficam feitos sozinhos quando o plano ou a mochila já têm a informação', () => {
    const p = perfilReal('Sul');
    const m = localDoPerfil(p);
    const plano = {
      ...ESTADO_INICIAL.plano,
      contatos: [
        { id: '1', nome: 'Ana', relacao: '', telefone: '1' },
        { id: '2', nome: 'Beto', relacao: '', telefone: '2' },
      ],
    };
    const passos = organizarPassos(p, m, { ...vazio, plano, kitTenho: { docs: true } }, hoje);
    const de = (id: string) => passos.find((x) => x.tarefa.id === id)!;
    expect(de('contatos')).toMatchObject({ situacao: 'feita', automatica: true });
    expect(de('documentos')).toMatchObject({ situacao: 'feita', automatica: true });
    expect(de('ponto-encontro').situacao).not.toBe('feita');
  });

  it('nenhum passo aponta para uma tela que não existe mais', () => {
    for (const r of ['Sul', 'Sudeste', 'Centro-Oeste', 'Nordeste', 'Norte'] as Regiao[]) {
      const p = perfilReal(r, { membros: { idoso: 1, crianca: 1, bebe: 1, gestante: 1, cronico: 1, pcd: 1, pet: 1 } });
      for (const t of gerarTarefas(p, localDoPerfil(p))) {
        if (t.link) expect(['kit', 'plano', 'emergencia']).toContain(t.link);
      }
    }
  });
});

describe('formulário', () => {
  it('o total de pessoas nunca fica menor que quem foi marcado', () => {
    expect(minimoDePessoas({})).toBe(1);
    expect(minimoDePessoas({ pet: 1 })).toBe(1);
    expect(minimoDePessoas({ idoso: 1, crianca: 2, bebe: 1 })).toBe(4);
    // Quem toma remédio pode ser o próprio idoso: não soma.
    expect(minimoDePessoas({ idoso: 1, cronico: 1 })).toBe(1);
    expect(minimoDePessoas({ cronico: 3 })).toBe(3);
  });

  it('a pergunta de área de risco usa os exemplos da região', () => {
    expect(perguntaAreaDeRisco('Sudeste')).toBe('A casa fica perto de rio, morro ou rua que já alagou?');
    expect(perguntaAreaDeRisco('Centro-Oeste')).toBe('A casa fica perto de rio, mato que pega fogo ou rua que já alagou?');
    expect(perguntaAreaDeRisco(undefined)).toBe('A casa fica perto de rio, morro ou rua que já alagou?');
  });
});

describe('área de risco', () => {
  it('"não sei" usa o mapa do bairro no exemplo', () => {
    const vale = localDoPerfil(perfilExemplo('vale-das-aguas'));
    expect(moraEmAreaDeRisco(perfilExemplo('vale-das-aguas', 'Beira-Rio', { areaDeRisco: 'nao-sei' }), vale)).toBe(true);
    expect(moraEmAreaDeRisco(perfilExemplo('vale-das-aguas', 'Centro', { areaDeRisco: 'nao-sei' }), vale)).toBe(false);
  });
  it('"sim" vale para qualquer endereço', () => {
    const p = perfilReal('Sul', { areaDeRisco: 'sim' });
    expect(moraEmAreaDeRisco(p, localDoPerfil(p))).toBe(true);
  });
});

describe('alerta do momento', () => {
  it('reforça riscos da região só dentro da validade', () => {
    const norte = localDoPerfil(perfilReal('Norte'));
    expect(riscosOrdenados(norte, new Date('2026-12-16')).find((r) => r.risco === 'seca')?.reforcadoPor).toBe('El Niño 2026–2027');
    expect(riscosOrdenados(norte, new Date('2027-06-01')).some((r) => r.reforcadoPor)).toBe(false);
  });
  it('marca boletim antigo como vencido', () => {
    expect(alertaVencido('2026-12-01', 45, new Date('2026-12-20'))).toBe(false);
    expect(alertaVencido('2026-12-01', 45, new Date('2027-02-01'))).toBe(true);
  });
  it('a semana da missão muda na segunda-feira', () => {
    expect(semanaDe(new Date(2026, 11, 20))).toBe(semanaDe(new Date(2026, 11, 14)));
    expect(semanaDe(new Date(2026, 11, 21))).not.toBe(semanaDe(new Date(2026, 11, 20)));
  });
  it('distância zero para o mesmo ponto', () => {
    expect(distanciaKm({ lat: -10, lng: -40 }, { lat: -10, lng: -40 })).toBe(0);
  });
});

describe('salvar sem cadastro', () => {
  it('descarta perfis antigos ou quebrados sem perder o resto', () => {
    const antigo = { perfil: { municipioId: 'vale-das-aguas', bairroId: 'centro', adultos: 2 }, kitTenho: { lanterna: true } };
    const e = normalizar(antigo);
    expect(e.perfil).toBeNull();
    expect(e.kitTenho).toEqual({ lanterna: true });
    expect(normalizar('lixo')).toEqual(ESTADO_INICIAL);
  });

  it('a cópia salva abre de novo igualzinha', () => {
    const estado = { ...ESTADO_INICIAL, perfil: perfilReal('Sul'), kitTenho: { agua: true } };
    const texto = exportarCopia(estado);
    expect(importarCopia(texto)).toBe(true);
    expect(normalizar(JSON.parse(texto).estado)).toEqual(estado);
  });

  it('recusa arquivos que não são cópia do app', () => {
    expect(importarCopia('{"qualquer": 1}')).toBe(false);
    expect(importarCopia('não é json')).toBe(false);
    expect(importarCopia(JSON.stringify({ app: 'meu-ponto-seguro', estado: { perfil: null } }))).toBe(false);
  });
});

describe('leitura rápida dos guias', () => {
  it('separa a ação do motivo', async () => {
    const { dividirPasso } = await import('../src/lib/passos');
    expect(dividirPasso('Não ande em água de enchente: 30 cm já derrubam.')).toEqual(['Não ande em água de enchente', '30 cm já derrubam.']);
    expect(dividirPasso('Use botas. A lama transmite doenças.')).toEqual(['Use botas.', 'A lama transmite doenças.']);
  });
});

describe('navegação em 3 abas', () => {
  it('cada tela marca uma aba, e endereços antigos continuam abrindo', async () => {
    const { abaDaRota, lerRota } = await import('../src/lib/router');
    expect(abaDaRota({ nome: 'kit' })).toBe('inicio');
    expect(abaDaRota({ nome: 'ajustes' })).toBe('inicio');
    expect(abaDaRota({ nome: 'guia', id: 'enchente' })).toBe('guias');
    expect(abaDaRota({ nome: 'emergencia' })).toBe('emergencia');
    expect(lerRota('#/postos')).toEqual({ nome: 'emergencia' });
    expect(lerRota('#/mais')).toEqual({ nome: 'ajustes' });
    expect(lerRota('#/quiz/chuva')).toEqual({ nome: 'guias' });
    expect(lerRota('#/guias/calor')).toEqual({ nome: 'guia', id: 'calor' });
  });
});

describe('tempo ao vivo (Open-Meteo)', async () => {
  const { avisosDoTempo, buscarCoordenadas, converterPrevisao, descreverTempo, nomeDoDia, qualidadeDoAr, cenaAgora, periodoDoDia } = await import('../src/lib/clima');

  const resposta = (dias: Partial<{ codigo: number; max: number; min: number; chuva: number; rajada: number; uv: number; umidade: number }>[]) => ({
    current: { time: '2026-12-18T13:30', temperature_2m: 25, apparent_temperature: 27, relative_humidity_2m: 70, precipitation: 0, weather_code: 3, wind_speed_10m: 8, is_day: 1 },
    daily: {
      time: dias.map((_, i) => `2026-12-${String(18 + i).padStart(2, '0')}`),
      weather_code: dias.map((d) => d.codigo ?? 3),
      temperature_2m_max: dias.map((d) => d.max ?? 28),
      temperature_2m_min: dias.map((d) => d.min ?? 18),
      precipitation_sum: dias.map((d) => d.chuva ?? 0),
      precipitation_probability_max: dias.map(() => 40),
      wind_gusts_10m_max: dias.map((d) => d.rajada ?? 20),
      uv_index_max: dias.map((d) => d.uv ?? 6),
      relative_humidity_2m_min: dias.map((d) => d.umidade ?? 50),
    },
  });

  it('traduz os códigos do tempo e escolhe o fundo do cartão', () => {
    expect(descreverTempo(0)).toEqual({ texto: 'Céu limpo', tema: 'sol' });
    expect(descreverTempo(63).tema).toBe('chuva');
    expect(descreverTempo(95).tema).toBe('tempestade');
    const noite = converterPrevisao({ ...resposta([{}]), current: { ...resposta([{}]).current, weather_code: 0, is_day: 0 } }, 'x', null);
    expect(cenaAgora(noite)).toEqual({ clima: 'limpo', periodo: 'noite' });
  });

  it('escolhe a cena pelo tempo, pela temperatura e pela hora', () => {
    const agora = (extra: object) => {
      const r = resposta([{}]);
      return converterPrevisao({ ...r, current: { ...r.current, is_day: 1, ...extra } }, 'x', null);
    };
    expect(periodoDoDia('2026-12-18T09:00', true)).toBe('manha');
    expect(periodoDoDia('2026-12-18T15:00', true)).toBe('tarde');
    expect(periodoDoDia('2026-12-18T15:00', false)).toBe('noite');
    expect(cenaAgora(agora({ time: '2026-12-18T14:00', weather_code: 0, temperature_2m: 35 }))).toEqual({ clima: 'calor', periodo: 'tarde' });
    expect(cenaAgora(agora({ time: '2026-12-18T07:00', weather_code: 3, temperature_2m: 9 }))).toEqual({ clima: 'frio', periodo: 'manha' });
    expect(cenaAgora(agora({ time: '2026-12-18T10:00', weather_code: 63, temperature_2m: 35 })).clima).toBe('chuva');
    expect(cenaAgora(agora({ time: '2026-12-18T16:00', weather_code: 95 })).clima).toBe('tempestade');
  });

  it('dá nome aos dias a partir da data da cidade', () => {
    expect(nomeDoDia('2026-12-18', '2026-12-18')).toBe('hoje');
    expect(nomeDoDia('2026-12-19', '2026-12-18')).toBe('amanhã');
    expect(nomeDoDia('2026-12-20', '2026-12-18')).toBe('dom');
  });

  it('semana tranquila não gera aviso', () => {
    expect(avisosDoTempo(converterPrevisao(resposta([{}, {}, {}]), 'x', { aqi: 30, pm25: 5 }))).toEqual([]);
  });

  it('gera avisos de chuva, calor e ar ruim, com o perigo primeiro e link para o guia', () => {
    const c = converterPrevisao(resposta([{}, { max: 36 }, { chuva: 62 }]), 'x', { aqi: 120, pm25: 40 });
    const avisos = avisosDoTempo(c);
    expect(avisos.map((a) => a.id)).toEqual(['chuva', 'ar', 'calor']);
    expect(avisos[0]).toMatchObject({ nivel: 'perigo', guia: 'enchente', titulo: 'Chuva forte dom' });
    expect(avisos[0].texto).toContain('62 mm');
    expect(avisos[2]).toMatchObject({ guia: 'calor', titulo: 'Calor extremo amanhã: 36°C' });
    expect(avisos[1].guia).toBe('fumaca');
  });

  it('temporal tem prioridade sobre ventania no mesmo período', () => {
    const ids = avisosDoTempo(converterPrevisao(resposta([{ codigo: 95, rajada: 70 }]), 'x', null)).map((a) => a.id);
    expect(ids).toContain('temporal');
    expect(ids).not.toContain('vento');
  });

  it('classifica a qualidade do ar', () => {
    expect(qualidadeDoAr(40).nivel).toBe('bom');
    expect(qualidadeDoAr(130).nivel).toBe('ruim');
    expect(qualidadeDoAr(250).nivel).toBe('perigo');
  });

  it('acha a cidade certa quando o nome existe em vários estados', async () => {
    const fake = respostaJson({
      results: [
        { name: 'São Paulo', latitude: -9.45, longitude: -36.03, admin1: 'Alagoas' },
        { name: 'São Paulo', latitude: -23.55, longitude: -46.63, admin1: 'São Paulo' },
      ],
    });
    expect(await buscarCoordenadas('São Paulo', 'SP', fake)).toEqual({ lat: -23.55, lng: -46.63 });
    expect(await buscarCoordenadas('Sao Paulo', 'AL', fake)).toEqual({ lat: -9.45, lng: -36.03 });
    expect(await buscarCoordenadas('Lugar Nenhum', 'SP', respostaJson({}))).toBeNull();
  });
});

describe('pesquisa', () => {
  it('acha guias, passos e itens sem ligar para acentos', async () => {
    const { buscar } = await import('../src/lib/busca');
    expect(buscar('enchente').some((r) => r.rota === 'guias/enchente')).toBe(true);
    expect(buscar('agua').some((r) => r.titulo === 'Água para beber')).toBe(true);
    expect(buscar('remedios').length).toBeGreaterThan(0);
    expect(buscar('x')).toEqual([]);
    expect(buscar('palavraquenaoexiste')).toEqual([]);
  });
});

describe('alertas oficiais do INMET', async () => {
  const { alertasDoLocal, guiaDoEvento, periodoDoAlerta, pontoNaArea } = await import('../src/lib/inmet');
  const quadrado = JSON.stringify({ type: 'Polygon', coordinates: [[[-52, -31], [-50, -31], [-50, -29], [-52, -29], [-52, -31]]] });
  const aviso = (id: number, extra: object) => ({
    id,
    descricao: 'Chuvas Intensas',
    severidade: 'Perigo Potencial',
    inicio: '2026-12-18 09:17',
    fim: '2026-12-18 23:59',
    instrucoes: ['Evite enfrentar o mau tempo.'],
    ...extra,
  });

  it('sabe se um ponto está dentro da área do alerta', () => {
    expect(pontoNaArea(-30, -51, quadrado)).toBe(true);
    expect(pontoNaArea(-23.5, -46.6, quadrado)).toBe(false);
    expect(pontoNaArea(-30, -51, 'não é json')).toBe(false);
  });

  it('mostra só os alertas da cidade, pelo código do IBGE ou pela área', () => {
    const resposta = {
      hoje: [
        aviso(1, { geocodes: '4314902,4300406,', poligono: quadrado }),
        aviso(2, { descricao: 'Onda de Calor', severidade: 'Grande Perigo', geocodes: '3550308,' }),
      ],
      futuro: [aviso(3, { descricao: 'Vendaval', severidade: 'Perigo', poligono: quadrado, encerrado: true })],
    };
    expect(alertasDoLocal(resposta, { ibge: '4314902' }).map((a) => a.id)).toEqual(['1']);
    expect(alertasDoLocal(resposta, { coords: { lat: -30, lng: -51 } }).map((a) => a.id)).toEqual(['1']);
    const sp = alertasDoLocal(resposta, { ibge: '3550308' });
    expect(sp).toHaveLength(1);
    expect(sp[0]).toMatchObject({ nivel: 'perigo', guia: 'calor' });
    expect(alertasDoLocal(resposta, { ibge: '1111111' })).toEqual([]);
  });

  it('liga cada tipo de alerta ao guia certo e escreve o período', () => {
    expect(guiaDoEvento('Chuvas Intensas')).toBe('enchente');
    expect(guiaDoEvento('Tempestade')).toBe('tempestade');
    expect(guiaDoEvento('Declínio de Temperatura')).toBe('frio');
    expect(guiaDoEvento('Baixa Umidade')).toBe('seca');
    expect(guiaDoEvento('Algo novo')).toBeNull();
    expect(periodoDoAlerta('2026-12-18 09:17', '2026-12-19 23:59')).toBe('De 18/12 às 09:17 até 19/12 às 23:59');
  });
});

describe('saúde depois do desastre', async () => {
  const { GUIAS } = await import('../src/data/guias');
  const { buscar } = await import('../src/lib/busca');

  it('todo guia tem o bloco de cuidado com a saúde', () => {
    for (const g of GUIAS) expect(g.saude.length, g.id).toBeGreaterThan(0);
  });

  it('a pesquisa encontra os cuidados com a saúde', () => {
    expect(buscar('leptospirose').some((r) => r.rota === 'guias/enchente')).toBe(true);
    expect(buscar('vacinacao').some((r) => r.rota === 'kit')).toBe(true);
  });
});

describe('coordenadas por CEP', async () => {
  const { buscarCoordenadasPorCep } = await import('../src/lib/clima');

  it('retorna latitude e longitude da BrasilAPI v2 arredondadas (cerca de 1 km)', async () => {
    const fetcher = (async () =>
      new Response(JSON.stringify({ location: { coordinates: { latitude: '-23.5891', longitude: '-46.5123' } } }), { status: 200 })) as typeof fetch;
    await expect(buscarCoordenadasPorCep('03923-106', fetcher)).resolves.toEqual({ lat: -23.59, lng: -46.51 });
  });

  it('retorna null quando o CEP é inválido ou não traz coordenadas', async () => {
    const semCoords = (async () => new Response(JSON.stringify({ location: { coordinates: {} } }), { status: 200 })) as typeof fetch;
    await expect(buscarCoordenadasPorCep('123', semCoords)).resolves.toBeNull();
    await expect(buscarCoordenadasPorCep('03923106', semCoords)).resolves.toBeNull();
  });
});
