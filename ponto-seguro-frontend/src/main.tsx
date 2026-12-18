import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App';
import { avisar } from './lib/toast';
import './styles/index.css';

registerSW({
  immediate: true,
  onOfflineReady() {
    avisar('Pronto! O Meu Ponto Seguro agora funciona sem internet.', { tipo: 'info', duracao: 5000 });
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
