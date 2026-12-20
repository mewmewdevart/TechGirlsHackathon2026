import { useSyncExternalStore } from 'react';

/** Onde a pessoa está, para mostrar o jeito certo de instalar. */
export type Aparelho = 'iphone' | 'android' | 'mac-safari' | 'firefox' | 'computador';

export function detectarAparelho(ua: string, toques = 0): Aparelho {
  const iPadNovo = /Macintosh/.test(ua) && toques > 1; // iPad com iPadOS se apresenta como Mac
  if (/iPhone|iPad|iPod/.test(ua) || iPadNovo) return 'iphone';
  if (/Android/.test(ua)) return 'android';
  if (/Firefox\//.test(ua)) return 'firefox';
  if (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\//.test(ua)) return 'mac-safari';
  return 'computador';
}

/** Passo a passo curto quando o navegador não oferece o botão Instalar. */
export function comoInstalar(aparelho: Aparelho): string {
  switch (aparelho) {
    case 'iphone':
      return 'No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”. Crie o plano já pelo ícone: no iPhone, o app instalado guarda os dados separado do Safari.';
    case 'android':
      return 'No menu ⋮ do navegador, toque em “Instalar app” ou “Adicionar à tela inicial”.';
    case 'mac-safari':
      return 'No Safari, abra o menu Arquivo e escolha “Adicionar ao Dock”.';
    case 'firefox':
      return 'O Firefox não instala apps. Abra este site no Chrome ou no Edge para instalar, ou salve nos favoritos.';
    default:
      return 'No Chrome ou no Edge, clique no ícone de instalar no fim da barra de endereço, ou no menu do navegador, em “Instalar Ponto Seguro”. O app ganha um atalho na área de trabalho e no menu Iniciar.';
  }
}

/** Onde o atalho aparece depois de instalar. */
export function ondeFicaOAtalho(aparelho: Aparelho): string {
  if (aparelho === 'iphone' || aparelho === 'android') return 'Abre pelo ícone na tela inicial, mesmo sem internet';
  if (aparelho === 'mac-safari') return 'Abre pelo ícone no Dock, mesmo sem internet';
  return 'Abre pelo atalho na área de trabalho, mesmo sem internet';
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/*
 * O navegador avisa uma vez só que o app pode ser instalado (beforeinstallprompt).
 * Guardamos o aviso aqui, fora das telas, para o botão Instalar aparecer em qualquer tela aberta depois.
 */
let aviso: BeforeInstallPromptEvent | null = null;
let instalado = typeof window !== 'undefined' && window.matchMedia?.('(display-mode: standalone)').matches;
const ouvintes = new Set<() => void>();
let estado = { podeInstalar: false, instalado: Boolean(instalado) };
function mudar() {
  estado = { podeInstalar: Boolean(aviso) && !instalado, instalado: Boolean(instalado) };
  ouvintes.forEach((f) => f());
}
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    aviso = e as BeforeInstallPromptEvent;
    mudar();
  });
  window.addEventListener('appinstalled', () => {
    instalado = true;
    aviso = null;
    mudar();
  });
}

export function useInstalar() {
  const atual = useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => estado,
    () => estado,
  );
  const aparelho = typeof navigator === 'undefined' ? 'computador' : detectarAparelho(navigator.userAgent, navigator.maxTouchPoints);
  const instalar = async () => {
    if (!aviso) return;
    const e = aviso;
    await e.prompt();
    await e.userChoice;
    aviso = null;
    mudar();
  };
  return { ...atual, aparelho, instalar };
}
