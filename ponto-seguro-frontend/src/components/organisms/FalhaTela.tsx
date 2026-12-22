import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Phone, RotateCcw } from 'lucide-react';
import { Botao, LinkBotao } from '../atoms/Botao';
import { Mascote } from '../atoms/Mascote';

/**
 * Se uma tela não abrir (arquivo que não carregou, versão antiga em cache, erro no código),
 * mostra isto no lugar da tela em vez de deixar o app em branco. Os números de emergência
 * ficam aqui mesmo: não dependem de nada que precise carregar.
 */
export class FalhaTela extends Component<{ children: ReactNode }, { erro: boolean }> {
  state = { erro: false };

  static getDerivedStateFromError() {
    return { erro: true };
  }

  componentDidCatch(erro: Error, info: ErrorInfo) {
    console.error('Uma tela do Ponto Seguro não abriu.', erro, info.componentStack);
  }

  render() {
    if (!this.state.erro) return this.props.children;
    return (
      <section role="alert" aria-labelledby="falha-titulo" className="mx-auto flex max-w-xl flex-col items-center gap-4 py-8 text-center">
        <Mascote pose="pensando" tamanho={96} />
        <h1 id="falha-titulo" className="text-2xl">Esta tela não abriu</h1>
        <p className="text-lg text-tinta-2">Tente de novo. Se estiver sem internet, as telas que você já abriu antes continuam funcionando.</p>
        <Botao tamanho="grande" onClick={() => window.location.reload()}>
          <RotateCcw aria-hidden size={20} /> Tentar de novo
        </Botao>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <LinkBotao href="tel:193" variante="perigo">
            <Phone aria-hidden size={18} /> 193 Bombeiros
          </LinkBotao>
          <LinkBotao href="tel:192" variante="perigo">
            <Phone aria-hidden size={18} /> 192 SAMU
          </LinkBotao>
        </div>
      </section>
    );
  }
}
