import { describe, expect, it } from 'vitest';
import { codificarFicha, decodificarFicha, linkDaFicha, perfilDaFicha, prioridadeVisita, type FichaFamilia } from '../src/lib/acs';
import { localDoPerfil } from '../src/lib/local';
import { gerarKit, gerarTarefas } from '../src/lib/plano';
import { lerRota } from '../src/lib/router';

function ficha(extra: Partial<FichaFamilia> = {}): FichaFamilia {
  return {
    endereco: { cep: '95700000', rua: '', bairro: 'São João', cidade: 'Bento Gonçalves', uf: 'RS' },
    pessoas: 4,
    membros: { idoso: 1, bebe: 1 },
    areaDeRisco: 'sim',
    ...extra,
  };
}

const codigoDe = (obj: unknown) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(obj))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

describe('ficha do agente de saúde (QR Code)', () => {
  it('ida e volta preservam a família, inclusive acentos', () => {
    const f = ficha();
    expect(decodificarFicha(codificarFicha(f))).toEqual(f);
  });

  it('o código só usa caracteres seguros para link e QR Code', () => {
    expect(codificarFicha(ficha())).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it('não leva nome, telefone nem rua', () => {
    const json = atob(codificarFicha(ficha({ endereco: { cep: '95700000', rua: 'Rua das Flores, 12', bairro: 'Centro', cidade: 'Bento Gonçalves', uf: 'RS' } })).replace(/-/g, '+').replace(/_/g, '/'));
    expect(json).not.toContain('Flores');
    expect(Object.keys(JSON.parse(new TextDecoder().decode(Uint8Array.from(json, (c) => c.charCodeAt(0)))))).toEqual(['v', 'e', 'b', 'c', 'u', 'p', 'm', 'r']);
  });

  it('não guarda membros zerados', () => {
    const f = decodificarFicha(codificarFicha(ficha({ membros: { idoso: 0, gestante: 1 } })));
    expect(f?.membros).toEqual({ gestante: 1 });
  });

  it('recusa código quebrado, de outra versão ou com valores fora do esperado', () => {
    expect(decodificarFicha('')).toBeNull();
    expect(decodificarFicha('isto-nao-e-um-codigo')).toBeNull();
    const base = { v: 1, e: '', b: '', c: 'Recife', u: 'PE', p: 3, m: {}, r: 'nao' };
    expect(decodificarFicha(codigoDe(base))).not.toBeNull();
    expect(decodificarFicha(codigoDe({ ...base, v: 2 }))).toBeNull();
    expect(decodificarFicha(codigoDe({ ...base, u: 'XX' }))).toBeNull();
    expect(decodificarFicha(codigoDe({ ...base, c: '' }))).toBeNull();
    expect(decodificarFicha(codigoDe({ ...base, p: 0 }))).toBeNull();
    expect(decodificarFicha(codigoDe({ ...base, p: 999 }))).toBeNull();
    expect(decodificarFicha(codigoDe({ ...base, r: 'talvez' }))).toBeNull();
  });

  it('ignora membros desconhecidos e corta textos longos', () => {
    const f = decodificarFicha(codigoDe({ v: 1, e: 'abc', b: 'x'.repeat(300), c: 'Recife', u: 'pe', p: 2, m: { idoso: 1, hacker: 5, bebe: -1 }, r: 'nao-sei' }));
    expect(f?.membros).toEqual({ idoso: 1 });
    expect(f?.endereco.bairro).toHaveLength(80);
    expect(f?.endereco.uf).toBe('PE');
    expect(f?.endereco.cep).toBe('');
  });

  it('vira um perfil válido, com a região do estado, que gera passos e mochila', () => {
    const perfil = perfilDaFicha(ficha(), '2026-12-21T12:00:00.000Z');
    expect(perfil.regiao).toBe('Sul');
    expect(perfil.criadoEm).toBe('2026-12-21T12:00:00.000Z');
    const m = localDoPerfil(perfil);
    expect(gerarTarefas(perfil, m).length).toBeGreaterThan(3);
    expect(gerarKit(perfil, m).find((i) => i.id === 'agua')?.quantidadeTexto).toBe('48 litros');
  });

  it('o link abre a rota de receber o plano', () => {
    const codigo = codificarFicha(ficha());
    const link = linkDaFicha(codigo, 'https://exemplo.test/');
    expect(link).toBe(`https://exemplo.test/#/receber/${codigo}`);
    expect(lerRota(link.slice(link.indexOf('#')))).toEqual({ nome: 'receber', codigo });
  });
});

describe('prioridade na visita', () => {
  it('casa em área de risco com idoso e bebê é prioridade alta, com os motivos', () => {
    const p = prioridadeVisita(ficha());
    expect(p.nivel).toBe('alta');
    expect(p.motivos).toEqual(['Casa em área de risco', 'Pessoa idosa na casa', 'Bebê na casa']);
  });

  it('pessoa idosa que mora sozinha pesa mais que idoso com família', () => {
    const sozinha = prioridadeVisita(ficha({ pessoas: 1, membros: { idoso: 1 }, areaDeRisco: 'nao' }));
    const comFamilia = prioridadeVisita(ficha({ pessoas: 3, membros: { idoso: 1 }, areaDeRisco: 'nao' }));
    expect(sozinha.motivos).toContain('Pessoa idosa que mora sozinha');
    expect(sozinha.nivel).toBe('media');
    expect(comFamilia.nivel).toBe('media');
    expect(prioridadeVisita(ficha({ pessoas: 1, membros: { idoso: 1 }, areaDeRisco: 'nao-sei' })).nivel).toBe('alta');
  });

  it('pessoa com deficiência na área de risco é prioridade alta', () => {
    expect(prioridadeVisita(ficha({ membros: { pcd: 1 }, areaDeRisco: 'sim' })).nivel).toBe('alta');
  });

  it('casa fora de área de risco e sem ninguém que precise de cuidado é prioridade comum', () => {
    const p = prioridadeVisita(ficha({ membros: { pet: 1 }, areaDeRisco: 'nao' }));
    expect(p.nivel).toBe('comum');
    expect(p.motivos).toEqual([]);
  });
});

describe('rotas novas', () => {
  it('abre a tela de saúde e o modo agente', () => {
    expect(lerRota('#/saude')).toEqual({ nome: 'saude' });
    expect(lerRota('#/ubs')).toEqual({ nome: 'saude' });
    expect(lerRota('#/acs')).toEqual({ nome: 'acs' });
    expect(lerRota('#/receber')).toEqual({ nome: 'receber', codigo: '' });
  });
});
