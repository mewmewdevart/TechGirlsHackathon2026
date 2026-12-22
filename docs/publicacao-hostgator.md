# Publicação na HostGator

Passo a passo para colocar uma versão nova do Ponto Seguro no ar em **https://mewmewdevart.online/**, o domínio principal da conta, na pasta `public_html`.

O app é um site estático: não precisa de Node, PHP nem banco de dados no servidor.

## 1. Gerar o build

1. O endereço do site fica em `ponto-seguro-frontend/.env.production`. Com ele, o build gera o `canonical`, o Open Graph com URL completa, o `robots.txt` e o `sitemap.xml`. Para outro domínio, copie o `.env.example` para `.env.production.local` e troque o endereço.
2. Na pasta `ponto-seguro-frontend`, rode:

   ```bash
   npm run build
   ```

   Sai tudo em `dist/`, inclusive o arquivo oculto `.htaccess`.
3. Compacte **o conteúdo** de `dist/` (não a pasta) num `.zip`. Os arquivos precisam ficar na raiz do zip: `index.html`, `.htaccess`, `sw.js`, `assets/`, `screenshots/` e os ícones.

## 2. Enviar para o servidor

1. No cPanel, confira em **SSL/TLS Status** se o certificado do domínio está ativo. O `.htaccess` manda todo mundo para `https://` e tira o `www.`.
2. Abra o **Gerenciador de Arquivos**, entre em `public_html` e ligue **Mostrar arquivos ocultos**, para ver o `.htaccess`.
3. Apague só os arquivos do app: os da raiz (`index.html`, `.htaccess`, `sw.js`, `workbox-*.js`, manifests, ícones, `robots.txt`, `sitemap.xml`) e as pastas `assets/` e `screenshots/`.

   > **Não apague** a pasta `.well-known/`: o cPanel usa ela para renovar o certificado SSL. A `cgi-bin/` é padrão da HostGator e pode ficar. Também mantenha qualquer arquivo que você tenha colocado à mão, como uma verificação do Google.

   Apagar os arquivos antigos de `assets/` é opcional. Se ficarem, ajudam quem ainda está com a versão anterior aberta.
4. Envie o `.zip`, clique nele e use **Extract**, aceitando substituir os arquivos.
5. Apague o `.zip` do `public_html`.

## 3. Conferir

1. Abra o site com internet e navegue pelas telas, inclusive o Modo Agente de Saúde.
2. Instale o app no celular e no computador (veja [Instalar no Celular e no Computador](../README.md#-instalar-no-celular-e-no-computador) no README), abra uma vez com internet e teste sem internet.
3. Quem já tinha o app instalado recebe a versão nova sozinho, na próxima vez que abrir com internet.

## O que o `.htaccess` faz

| O quê | Como |
| :--- | :--- |
| HTTPS obrigatório | Redireciona `http://` e `www.` para `https://mewmewdevart.online/` |
| Cabeçalhos de segurança | HSTS, CSP que só libera as APIs usadas, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy: no-referrer` e `Permissions-Policy` (só GPS, sem câmera nem microfone) |
| Cache certo para o PWA | Arquivos com hash no nome ficam em cache por 1 ano. `index.html`, `sw.js` e o manifest nunca ficam, para as atualizações chegarem |
| Sem listagem de pastas | `Options -Indexes` |

## Problemas comuns

- **Erro 500 logo depois do envio:** algumas contas não aceitam `Options -Indexes`. Apague essa linha do `.htaccess`.
- **Uma API nova não funciona no site, mas funciona no computador:** a CSP está bloqueando. Inclua o domínio da API no `connect-src` do `.htaccess` (em `ponto-seguro-frontend/public/.htaccess`) e do `vite.config.ts`, e gere o build de novo.
- **O site abre a versão antiga:** recarregue a página com internet. O service worker está em modo `autoUpdate`: baixa a versão nova e assume na hora. Se ainda assim não mudar, confira se o `index.html` e o `sw.js` novos foram mesmo extraídos no `public_html`.
