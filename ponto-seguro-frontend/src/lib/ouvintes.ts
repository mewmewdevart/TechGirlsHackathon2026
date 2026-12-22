/** Quem quer saber quando um valor muda, no formato que o useSyncExternalStore pede. */
export function criarOuvintes() {
  const lista = new Set<() => void>();
  return {
    assinar(fn: () => void) {
      lista.add(fn);
      return () => {
        lista.delete(fn);
      };
    },
    avisar() {
      lista.forEach((fn) => fn());
    },
  };
}
