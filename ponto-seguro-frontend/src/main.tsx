import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App';
import { avisar } from './lib/toast';
import './styles/index.css';

// Depois de uma versão nova no ar, o celular pode pedir um arquivo de tela que não existe mais.
// Recarrega uma vez para pegar a versão nova; se falhar de novo, a tela de falha aparece.
window.addEventListener('vite:preloadError', (evento) => {
  if (sessionStorage.getItem('recarregou-versao')) return;
  sessionStorage.setItem('recarregou-versao', '1');
  evento.preventDefault();
  window.location.reload();
});
window.addEventListener('load', () => setTimeout(() => sessionStorage.removeItem('recarregou-versao'), 10_000));

registerSW({
  immediate: true,
  onOfflineReady() {
    avisar('Pronto! O Ponto Seguro agora funciona sem internet.', { tipo: 'info', duracao: 5000 });
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
