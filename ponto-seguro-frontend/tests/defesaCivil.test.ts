import { describe, expect, it } from 'vitest';
import { canaisDefesaCivilPorUf, linkOficial, URL_PLANO_FAMILIAR_SP } from '../src/data/defesaCivil';

describe('link oficial pelo estado da casa', () => {
  it('quem mora em SP vai para a página do SP Sempre Alerta daquele guia', () => {
    const l = linkOficial('SP', { guiaId: 'enchente' });
    expect(l.url).toContain('spsemprealerta.sp.gov.br/orientacoes/inundacoes');
    expect(l.rotulo).toContain('SP Sempre Alerta');
    expect(l.sp).toBe(true);
    expect(linkOficial('sp', { planoFamiliar: true }).url).toBe(URL_PLANO_FAMILIAR_SP);
  });

  it('quem mora em outro estado conhecido vai para a Defesa Civil de lá, nunca para SP', () => {
    const l = linkOficial('RS', { guiaId: 'enchente' });
    expect(l.url).toBe('https://www.defesacivil.rs.gov.br/');
    expect(l.rotulo).toBe('Ver orientações da Defesa Civil do Rio Grande do Sul');
    expect(l.rotuloCurto).toBe('Defesa Civil RS');
    expect(l.sp).toBe(false);
    expect(linkOficial('MG', { planoFamiliar: true }).url).not.toContain('spsemprealerta');
  });

  it('estado sem portal no app, ou sem endereço, vai para a Defesa Civil Nacional', () => {
    for (const uf of ['PB', 'RN', undefined]) {
      const l = linkOficial(uf, { guiaId: 'calor' });
      expect(l.url).toContain('gov.br/mdr');
      expect(l.rotuloCurto).toBe('Defesa Civil Nacional');
      expect(l.sp).toBe(false);
    }
  });

  it('os 25 estados com portal oficial têm link próprio, e o título bate com o link', () => {
    const comPortal = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PR', 'PE', 'PI', 'RJ', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
    for (const uf of comPortal) {
      const c = canaisDefesaCivilPorUf(uf);
      expect(c.portalUrl, uf).not.toContain('gov.br/mdr');
      expect(c.orgaoCurto, uf).toBe(`Defesa Civil ${uf}`);
    }
    expect(canaisDefesaCivilPorUf('PB').orgaoCurto).toBe('Defesa Civil Nacional');
    expect(canaisDefesaCivilPorUf('BA').nomeCompleto).toBe('Defesa Civil da Bahia');
    expect(canaisDefesaCivilPorUf('GO').nomeCompleto).toBe('Defesa Civil de Goiás');
  });
});
