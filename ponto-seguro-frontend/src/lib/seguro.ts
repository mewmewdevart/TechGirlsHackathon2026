export function semFalhar(acao: () => void) {
  try {
    acao();
  } catch {
    return;
  }
}
