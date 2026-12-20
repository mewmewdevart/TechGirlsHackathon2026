import type { Preferencias } from './types';

/** Tamanhos de texto oferecidos, em % do tamanho normal. Passos fixos para o A− e o A+. */
export const TAMANHOS_TEXTO = [90, 100, 115, 130, 150] as const;
export const TAMANHO_PADRAO = 100;

export const LEITURA_PADRAO: Preferencias = {
  tamanhoTexto: TAMANHO_PADRAO,
  altoContraste: false,
  destacarLinks: false,
  reduzirAnimacoes: false,
  espacoLinhas: false,
};

/** Aceita preferências antigas (só "texto maior") e valores fora da lista, sem quebrar. */
export function normalizarLeitura(bruto: unknown): Preferencias {
  if (!bruto || typeof bruto !== 'object') return LEITURA_PADRAO;
  const salvo = bruto as Partial<Preferencias> & { textoGrande?: boolean };
  const tamanho = Number(salvo.tamanhoTexto);
  const tamanhoTexto = (TAMANHOS_TEXTO as readonly number[]).includes(tamanho) ? tamanho : salvo.textoGrande ? 115 : TAMANHO_PADRAO;
  return {
    tamanhoTexto,
    altoContraste: salvo.altoContraste === true,
    destacarLinks: salvo.destacarLinks === true,
    reduzirAnimacoes: salvo.reduzirAnimacoes === true,
    espacoLinhas: salvo.espacoLinhas === true,
  };
}

/** Próximo tamanho para cima (+1) ou para baixo (−1). Para no primeiro e no último. */
export function mudarTamanho(atual: number, direcao: 1 | -1): number {
  const lista = TAMANHOS_TEXTO as readonly number[];
  const i = lista.indexOf(atual);
  const base = i === -1 ? lista.indexOf(TAMANHO_PADRAO) : i;
  return lista[Math.min(lista.length - 1, Math.max(0, base + direcao))];
}

export function leituraAlterada(p: Preferencias): boolean {
  return (Object.keys(LEITURA_PADRAO) as (keyof Preferencias)[]).some((k) => p[k] !== LEITURA_PADRAO[k]);
}

/** Frase curta para a linha de Ajustes: "Texto em 115% · alto contraste" ou "Tamanho do texto, contraste e mais". */
export function resumoLeitura(p: Preferencias): string {
  const ligados = [
    p.tamanhoTexto !== TAMANHO_PADRAO && `texto em ${p.tamanhoTexto}%`,
    p.altoContraste && 'alto contraste',
    p.destacarLinks && 'links destacados',
    p.reduzirAnimacoes && 'sem animações',
    p.espacoLinhas && 'mais espaço entre linhas',
  ].filter(Boolean) as string[];
  if (!ligados.length) return 'Tamanho do texto, contraste e mais';
  const frase = ligados.join(' · ');
  return frase[0].toUpperCase() + frase.slice(1);
}

/** Classes que vão no <html>. O CSS de cada uma fica em styles/index.css. */
export function classesLeitura(p: Preferencias): Record<string, boolean> {
  return {
    'texto-grande': p.tamanhoTexto > TAMANHO_PADRAO,
    'alto-contraste': p.altoContraste,
    'destacar-links': p.destacarLinks,
    'sem-animacao': p.reduzirAnimacoes,
    'espaco-linhas': p.espacoLinhas,
  };
}

export function aplicarLeitura(p: Preferencias, raiz: HTMLElement = document.documentElement) {
  for (const [classe, ligada] of Object.entries(classesLeitura(p))) raiz.classList.toggle(classe, ligada);
  raiz.style.fontSize = p.tamanhoTexto === TAMANHO_PADRAO ? '' : `${p.tamanhoTexto}%`;
}
