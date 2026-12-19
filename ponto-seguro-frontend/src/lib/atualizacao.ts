/** Quanto tempo faz que um dado guardado (tempo, alertas) foi buscado, em palavras simples. */

const dois = (n: number) => String(n).padStart(2, '0');
const hora = (d: Date) => `${dois(d.getHours())}:${dois(d.getMinutes())}`;

/** Data local no formato AAAA-MM-DD (o mesmo das datas da previsão). */
export function dataLocal(d: Date = new Date()): string {
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
}

export function idadeDosDados(buscadoEm: string | number | Date, agora: Date = new Date()): string {
  const d = new Date(buscadoEm);
  const minutos = Math.max(0, Math.round((agora.getTime() - d.getTime()) / 60000));
  if (minutos < 2) return 'agora há pouco';
  if (minutos < 60) return `há ${minutos} minutos`;
  const horas = Math.floor(minutos / 60);
  if (dataLocal(d) === dataLocal(agora)) return horas === 1 ? 'há 1 hora' : `há ${horas} horas`;
  const ontem = new Date(agora);
  ontem.setDate(agora.getDate() - 1);
  if (dataLocal(d) === dataLocal(ontem)) return `ontem às ${hora(d)}`;
  return `${dois(d.getDate())}/${dois(d.getMonth() + 1)} às ${hora(d)}`;
}

/** Passou mais tempo que o limite? Por padrão, 3 horas: o tempo e os alertas mudam rápido. */
export function estaVelho(buscadoEm: string | number | Date, agora: Date = new Date(), limiteMs = 3 * 60 * 60 * 1000): boolean {
  return agora.getTime() - new Date(buscadoEm).getTime() > limiteMs;
}
