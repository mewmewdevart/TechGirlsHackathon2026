/**
 * Cores oficiais do app para usar em desenhos SVG (como a Capi), onde as classes do Tailwind não chegam.
 * Precisam ser iguais às de src/styles/index.css: o teste "cores da Capi" confere isso.
 */
export const COR = {
  dourado: '#cacf85',
  alerta: '#6e6b23',
  mar: '#4d5382',
  marBorda: '#b6bbd4',
  perigo: '#b5484f',
  tinta: '#2c2836',
  borda: '#e2e5dc',
  pessegoSuave: '#f4f5df',
  oliva: '#8cba80',
  mato: '#446e3d',
} as const;
