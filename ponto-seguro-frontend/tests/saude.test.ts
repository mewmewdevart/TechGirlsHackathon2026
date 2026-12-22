import { describe, expect, it } from 'vitest';
import { GUIAS } from '../src/data/guias';
import { ALERTAS_POR_MEMBRO, SINAIS_SAUDE, sinaisOrdenados } from '../src/data/sinaisSaude';
import { buscar } from '../src/lib/busca';
import { RISCOS_POR_REGIAO } from '../src/lib/local';
import type { RiscoId } from '../src/lib/types';

describe('quando procurar a UBS', () => {
  it('todo sinal diz quando ir à UBS e quando é urgente, e tem fonte', () => {
    for (const s of SINAIS_SAUDE) {
      expect(s.ubs.length, s.id).toBeGreaterThan(0);
      expect(s.urgente.length, s.id).toBeGreaterThan(0);
      expect(s.fonte, s.id).toMatch(/Ministério da Saúde/);
    }
  });

  it('os ids são únicos e os guias citados existem', () => {
    expect(new Set(SINAIS_SAUDE.map((s) => s.id)).size).toBe(SINAIS_SAUDE.length);
    const guias = new Set(GUIAS.map((g) => g.id));
    for (const s of SINAIS_SAUDE) if (s.guia) expect(guias.has(s.guia), s.id).toBe(true);
  });

  it('leptospirose fala dos 30 dias depois da enchente e manda contar do contato com a água', () => {
    const lepto = SINAIS_SAUDE.find((s) => s.id === 'leptospirose')!;
    expect(lepto.riscos).toContain('chuva');
    expect(lepto.quando).toMatch(/30 dias/);
    expect(lepto.conte).toMatch(/água ou lama da enchente/);
  });

  it('dengue avisa para não tomar AAS nem anti-inflamatório', () => {
    const dengue = SINAIS_SAUDE.find((s) => s.id === 'dengue')!;
    expect(dengue.emCasa.join(' ')).toMatch(/AAS/);
    expect(dengue.emCasa.join(' ')).toMatch(/ibuprofeno/);
  });

  it('saúde mental sempre traz o CVV 188', () => {
    expect(SINAIS_SAUDE.find((s) => s.id === 'mente')!.urgente.join(' ')).toMatch(/188/);
  });

  it('cada região tem sinais próprios, e os da região vêm primeiro', () => {
    for (const [regiao, riscos] of Object.entries(RISCOS_POR_REGIAO)) {
      const ids = riscos.filter((r) => r.nivel !== 'baixo').map((r) => r.risco as RiscoId);
      const { daRegiao, outros } = sinaisOrdenados(ids);
      expect(daRegiao.length, regiao).toBeGreaterThan(0);
      expect(daRegiao.length + outros.length).toBe(SINAIS_SAUDE.length);
      expect(daRegiao.every((s) => s.riscos.some((r) => ids.includes(r)))).toBe(true);
    }
  });

  it('no Sul (chuva), leptospirose está entre os sinais da região; no Nordeste (seca e calor), o calor', () => {
    const sul = sinaisOrdenados(['chuva', 'vendaval', 'deslizamento', 'frio', 'dengue']).daRegiao.map((s) => s.id);
    expect(sul).toContain('leptospirose');
    const nordeste = sinaisOrdenados(['seca', 'calor', 'dengue']).daRegiao.map((s) => s.id);
    expect(nordeste).toContain('calor');
    expect(nordeste).not.toContain('leptospirose');
  });

  it('sem riscos, tudo fica em "outros"', () => {
    const { daRegiao, outros } = sinaisOrdenados();
    expect(daRegiao).toEqual([]);
    expect(outros).toHaveLength(SINAIS_SAUDE.length);
  });

  it('há aviso para grávida, bebê e pessoa idosa', () => {
    expect(ALERTAS_POR_MEMBRO.gestante).toMatch(/maternidade/);
    expect(ALERTAS_POR_MEMBRO.bebe).toMatch(/UPA/);
    expect(ALERTAS_POR_MEMBRO.idoso).toBeTruthy();
  });

  it('a busca encontra as páginas novas', () => {
    expect(buscar('leptospirose').some((r) => r.rota === 'saude')).toBe(true);
    expect(buscar('agente de saude').some((r) => r.rota === 'acs')).toBe(true);
  });
});
