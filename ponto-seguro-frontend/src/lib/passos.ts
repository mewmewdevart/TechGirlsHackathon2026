const capitalizar = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export function dividirPasso(passo: string): [string, string?] {
  const doisPontos = passo.indexOf(': ');
  if (doisPontos > 0 && doisPontos < 90) return [passo.slice(0, doisPontos), capitalizar(passo.slice(doisPontos + 2))];
  const ponto = passo.indexOf('. ');
  if (ponto > 0 && ponto < passo.length - 2) return [passo.slice(0, ponto + 1), passo.slice(ponto + 2)];
  return [passo];
}
