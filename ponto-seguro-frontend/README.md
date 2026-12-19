# Ponto Seguro: o plano da sua família para desastres

> Digite o **CEP** e **quantas pessoas moram com você**. Em 1 minuto, o app monta o **plano da família** para enchentes, deslizamentos, ventanias, calor, frio, seca e queimadas. **Sem cadastro, sem senha** e funciona **sem internet**.

Projeto do **1º Hackathon Tech Girls**, com o tema Saúde Pública (dezembro de 2026).

---

## O problema

Desastres naturais são um problema de saúde pública. Eles causam afogamentos, ferimentos, hipotermia, desidratação e doenças transmitidas pela água e pelo ar, e ainda interrompem o atendimento nos postos. Cada região do Brasil tem os seus:

| Desastre | Onde é mais comum | Riscos para a saúde |
|---|---|---|
| Enchente e alagamento | Todo o país, com cheias longas no Norte | Afogamento, leptospirose, diarreia |
| Deslizamento | Encostas e morros ocupados, principalmente no Sudeste e no Sul | Soterramento, ferimentos |
| Temporal, vendaval, ciclone e granizo | Sul e Sudeste | Ferimentos, falta de energia |
| Onda de calor | Todo o país | Desidratação, insolação, risco cardiovascular |
| Frio intenso e geada | Sul e serras do Sudeste | Hipotermia, doenças respiratórias |
| Seca e estiagem | Nordeste e Norte | Falta de água, doenças diarreicas |
| Queimadas e fumaça | Norte e Centro-Oeste | Crises respiratórias |

A maioria desses eventos **volta na mesma época todo ano**, e alguns ficam mais prováveis com fenômenos previstos com meses de antecedência, como o **El Niño 2026–2027**. Mesmo assim, os alertas oficiais só avisam **quando o evento já está chegando**. Quase ninguém usa esse tempo para se preparar, principalmente quem tem menos recursos.

## A solução: uma promessa, três abas

**"Diga onde você mora e quantas pessoas moram com você. O app diz o que preparar."**

### 1. Uma tela, três perguntas
- **Onde você mora?** A pessoa digita o CEP e o app preenche a cidade e o bairro pelo [ViaCEP](https://viacep.com.br). Sem internet ou sem saber o CEP, ela escreve a cidade e escolhe o estado.
- **Quantas pessoas moram na casa?** Um botão de − e +. Botões opcionais marcam quem precisa de cuidado especial: pessoa idosa, criança, bebê, grávida, quem toma remédio todo dia, pessoa com deficiência e bicho de estimação.
- **A casa fica perto de rio, morro ou rua que já alagou?** Sim, não ou não sei.

Ao tocar em **"Criar meu plano"**, tudo fica salvo no próprio navegador. Não há conta, login nem servidor.

### 2. As três abas
| Aba | O que tem |
|---|---|
| **Minha casa** | **Tempo ao vivo da cidade**: uma ilustração muda conforme o tempo (céu limpo, nublado, chuva, temporal, calor, frio) e a hora do dia (manhã, tarde, noite), num total de 18 cenas e mostra temperatura, sensação, chuva, vento e umidade. Abaixo, a previsão de **8 dias**. Na lateral, os **avisos dos próximos dias** (chuva forte, temporal, ventania, calor, frio, ar seco, sol extremo, ar poluído), cada um levando ao guia certo, e a **qualidade do ar**. Também traz o resumo da casa, o progresso, a missão da semana e o alerta do momento. Também dá acesso a três partes do plano: **Passos** (tarefas com prazo), **Mochila de emergência** (quantidades calculadas pelo número de pessoas) e **Plano familiar de emergência** (contatos, pontos de encontro e quem cuida de quem, para imprimir). |
| **O que fazer** | Guias de enchente, temporal, deslizamento, calor, frio, seca, queimadas, dengue e falta de energia. Cada um explica o que fazer **antes, durante e depois** e lista os **sinais de alerta** que pedem socorro imediato. Com o plano criado, mostra no topo os **riscos mais comuns da região** da casa. Os guias abrem mesmo sem plano criado. |
| **Emergência** | Abre sempre, mesmo sem plano. Tem os números 192, 193, 199 e 190 em botões grandes e links para procurar **posto de saúde, UPA 24h e abrigos perto do CEP** no mapa. |

### 3. Barra do topo
- **Pesquisar** abre um painel pela esquerda que procura em guias, passos e itens da mochila, sem ligar para acentos.
- **Sino**: avisos do tempo dos próximos dias.
- **Engrenagem**: Ajustes.

### 4. Ajustes
- Mudar o endereço ou as pessoas da casa. Os passos e itens já marcados continuam marcados.
- **Salvar uma cópia** do plano num arquivo `.json` e **abrir a cópia** em outro celular, sem precisar de conta.
- Pedir ao navegador para **não apagar o plano** quando faltar espaço (`navigator.storage.persist`).
- Letra maior, instalar o app, ver a família de exemplo e apagar os dados.

### Por que, se já existem os alertas oficiais?
**Os alertas avisam quando o perigo chega. O Ponto Seguro prepara a família semanas antes, do jeito da casa dela, e funciona sem internet.** O app não substitui o SMS 40199 nem a Defesa Civil: ele mostra o alerta oficial do INMET para a cidade da pessoa e usa o tempo de calmaria para montar a mochila, o plano familiar e os cuidados com a saúde.

### O que diferencia o projeto
- **Alerta oficial da sua cidade.** Os avisos do INMET (Instituto Nacional de Meteorologia) aparecem no topo da tela quando valem para a cidade da pessoa, com o nível de perigo, o horário e um link para o guia certo.
- **Saúde depois do desastre.** Cada guia tem o bloco **Cuide da saúde depois**: sinais de leptospirose, desidratação, hipotermia e dengue, vacina contra tétano, remédios que precisam de geladeira, saúde mental (CVV 188) e links para a UBS e a UPA mais perto.
- **Simples para qualquer pessoa.** São 3 perguntas numa tela só, com frases curtas, a mascote Capi (capivara de capa de chuva, personagem original em SVG) e um botão "Ouvir".
- **Feito para a família.** A água, a comida e os itens especiais (fraldas, remédios, ração) mudam conforme quem mora na casa.
- **Antecipação.** Mostra a época de cada desastre e um alerta sazonal com data de publicação. Depois da validade, o alerta aparece como **desatualizado**.
- **Privacidade por design.** Não tem login nem banco de dados. Só o CEP e uma posição aproximada (cerca de 1 km) saem do aparelho, para descobrir a cidade e o tempo. Nomes e telefones do plano familiar nunca saem.
- **Offline-first.** Depois do primeiro acesso, o app inteiro fica no aparelho e funciona em **modo avião**.
- **Sem jogo onde não deve ter.** A única gamificação é a missão da semana, sem punição. Não há ranking, nem pontos por compra, nem nada de jogo nas telas de emergência.

## Demonstração sugerida (2 minutos)

1. Digite um CEP qualquer (por exemplo `01001-000`) e veja a cidade aparecer sozinha. Escolha **4 pessoas** e marque **criança** e **pessoa idosa**. Toque em **Criar meu plano**.
2. Em **Minha casa**, abra a mochila calculada para 4 pessoas. Em **O que fazer**, mostre os riscos da região.
3. Abra **Emergência** e toque em "Posto de saúde (UBS)" para abrir o mapa perto do CEP.
4. Em **Ajustes**, toque em **Salvar uma cópia**: é assim que o plano vai para outro celular sem cadastro.
5. Ou toque em **"Ver com uma família de exemplo"** para uma família fictícia em Vale das Águas, com postos e abrigos fictícios.
6. **Ative o modo avião** e recarregue a página: tudo continua funcionando.

## Tecnologias

| Camada | Escolha | Por quê |
|---|---|---|
| Interface | React 19 + TypeScript | Componentes tipados e fáceis de manter |
| Estilo | Tailwind CSS v4 (plugin do Vite) | Tokens da identidade no `@theme`, só classes utilitárias, responsivo por breakpoints |
| Build | Vite 8 | Gera arquivos estáticos que rodam na HostGator sem Node no servidor |
| PWA | vite-plugin-pwa (Workbox) | Manifest, service worker e cache offline gerados automaticamente |
| Endereço | ViaCEP e BrasilAPI | APIs públicas e gratuitas, sem chave. Só o CEP é enviado. A BrasilAPI devolve as coordenadas do CEP, que o app arredonda para cerca de 1 km |
| Alertas oficiais | INMET (avisos ativos) | Público, sem chave e liberado para o navegador. Filtrado pela cidade no próprio aparelho |
| Tempo e ar ao vivo | Open-Meteo (previsão, qualidade do ar e coordenadas da cidade) | Gratuito, sem chave e liberado para o navegador. A última previsão fica guardada para aparecer sem internet |
| Ícones | lucide-react | Ícones SVG que entram no bundle, então funcionam offline |
| Testes | Vitest | 45 testes: alertas do INMET, saúde nos guias, CEP, tempo e avisos, riscos por região, mochila, passos, pesquisa, cópia de segurança e abas |
| Estado | `useSyncExternalStore` + `localStorage` | Sem backend, com sincronização entre abas |
| Rotas | Hash router próprio (`#/kit`) | Funciona em qualquer subpasta e offline, sem configurar o servidor |

### Conteúdo dos guias
Os nomes e a estrutura dos guias seguem as orientações da Defesa Civil de São Paulo no [SP Sempre Alerta](https://www.spsemprealerta.sp.gov.br/): cada situação tem **Fique alerta** e **o que fazer antes, durante e depois**. O texto foi reescrito em frases curtas e palavras do dia a dia. São 12 guias: Inundações, Tempestades raios e granizo, Vendaval, Deslizamentos, Calor extremo, Baixas temperaturas, Estiagem, Incêndios florestais, Dengue, Queda de energia, Afogamento e Produtos perigosos.

### Visual e acessibilidade
- Fonte **Atkinson Hyperlegible Next**, criada pelo Braille Institute para ser fácil de ler por pessoas com baixa visão.
- Identidade acolhedora: fundo areia, cartões brancos com cantos de 6 px e sombra suave, índigo como cor principal, oliva e dourado de apoio e vermelho só para emergência. As 18 cenas do cartão do tempo e as 12 cenas dos guias são ilustrações flat geradas na paleta do projeto e salvas em WebP (cerca de 380 KB no total, guardadas para uso offline). Só o logo é SVG.
- Os tokens (cores, raios, sombras, fonte e animações) ficam em `src/styles/index.css`, no bloco `@theme` do Tailwind.
- HTML semântico, link "pular para o conteúdo", `fieldset` e `legend` nas perguntas e `aria-pressed` nos botões de escolha.
- Áreas de toque com pelo menos 44 px, foco visível e contraste AA.
- Opção **"Texto maior"** e leitura em voz alta (Web Speech API).
- Respeita `prefers-reduced-motion` e tem versão para impressão (`print:`).
- *Mobile-first*: barra inferior no celular e abas no topo a partir de 1024 px.

## Estrutura

O código segue o **Atomic Design**: peças pequenas formam peças maiores, e as telas só juntam organismos.

```
ponto-seguro-frontend/
├── public/                     ícones do PWA e .htaccess
├── src/
│   ├── app/                    App (rotas) e o tipo do contexto das telas
│   ├── components/
│   │   ├── atoms/              Botao, BotaoIcone, Cartao, Selo, Campos, Checar, BarraProgresso, Dialogo, Mascote, FundoTempo, ImagemGuia, MedidorAr…
│   │   ├── molecules/          BotaoOuvir, Fala, Campo, Contador, Segmentado, TarefaItem, ItemKit, CartaoGuia, BotaoStatus…
│   │   ├── organisms/          Cabecalho, PainelBusca, CartaoTempo, PrevisaoSemana, PassosGuia, CategoriaKit, FolhaImpressao…
│   │   └── templates/          ModeloApp (cabeçalho, navegação e avisos) e ModeloPagina (título, voltar e ações)
│   ├── pages/                  BoasVindas, Inicio, Passos, Mochila, PlanoFamiliar, Guias, Guia, Emergencia, Ajustes
│   ├── hooks/                  useEnderecoPorCep (busca do CEP no cadastro)
│   ├── data/                   guias, passos, itens da mochila, alertas sazonais e a cidade fictícia do exemplo
│   ├── lib/                    regras sem interface: plano, clima, CEP, rotas, estado, busca, fala, toasts
│   └── styles/index.css        Tailwind, tokens da identidade (@theme) e base
├── tests/                      testes com Vitest
└── vite.config.ts              React, Tailwind, PWA e Vitest
```

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento
npm test           # testes
npm run lint       # ESLint
npm run build      # gera a pasta dist/
npm run preview    # serve o build, com o service worker ativo
```

## Deploy na HostGator

1. Copie `.env.example` para `.env.production.local` e troque `VITE_SITE_URL` pelo endereço do site (ex.: `https://seu-dominio.com.br/`). Com isso o build gera `canonical`, Open Graph com URL completa, `robots.txt` e `sitemap.xml`. Sem o arquivo, o build funciona do mesmo jeito, só sem as URLs completas.
2. Rode `npm run build`.
3. Envie **todo o conteúdo** de `dist/` para `public_html/`, ou para uma subpasta ou subdomínio, pelo Gerenciador de Arquivos do cPanel ou por FTP. Inclua o arquivo oculto `.htaccess`.
4. No cPanel, ative o **SSL/HTTPS** do domínio. O modo offline só funciona com HTTPS, e o `.htaccess` já redireciona HTTP para HTTPS e envia os cabeçalhos de segurança (HSTS, CSP com as APIs usadas, `X-Frame-Options`). Se adicionar uma API nova, inclua o domínio no `connect-src` do `.htaccess` e do `vite.config.ts`.
5. Abra o site no celular, use "Adicionar à tela inicial" e teste no modo avião.

## Dados e privacidade

- **O que fica no aparelho:** o endereço, o número de pessoas, os passos marcados, a mochila e o combinado da família, tudo no `localStorage` do navegador. Nada vai para servidor.
- **O que sai do aparelho:** o **CEP**, enviado ao ViaCEP (para descobrir a cidade) e à BrasilAPI (para achar a posição do CEP) só quando a pessoa digita. Antes de buscar a previsão no Open-Meteo, o app **arredonda a posição para cerca de 1 km**, então a localização exata da casa não sai do aparelho. Sem CEP, vai só o **nome da cidade**.
- **Alertas oficiais:** a lista de avisos ativos do INMET é baixada inteira (nenhum dado da pessoa é enviado) e filtrada no aparelho pelo código IBGE da cidade, que vem do ViaCEP, ou pelas coordenadas da cidade dentro da área do aviso. Fica guardada por 30 minutos para funcionar sem internet.
- **Avisos do tempo:** além dos oficiais, o app calcula avisos a partir da previsão com regras simples (por exemplo, chuva de 30 mm ou mais no dia, máxima de 34 °C ou mais, rajadas de 60 km/h ou mais). Esses **não são oficiais** e aparecem marcados assim. Os links "perto de você" abrem o mapa com o CEP **só quando a pessoa toca**.
- **Riscos por região:** são uma referência geral inspirada no histórico de desastres de cada região do Brasil, não um mapa de risco da rua. O app indica a Defesa Civil (199) para saber os riscos do bairro.
- **Família de exemplo:** a cidade (Vale das Águas), os bairros, os postos, os nomes e os telefones são **fictícios**, como pede o regulamento. Para a demonstração ficar viva, o tempo e os alertas do INMET são **reais, de uma cidade do RS**, e a tela avisa isso.
- **Guias:** reúnem orientações gerais da Defesa Civil Nacional e do Ministério da Saúde e mostram a data de revisão. Antes de um uso real, o conteúdo precisa ser validado por profissionais.

## Limites

- **O app não substitui profissionais de saúde, a UBS nem os alertas da Defesa Civil.** Ele não faz diagnóstico e não indica remédios nem doses.
- Os riscos de um endereço real são os mais comuns da região, não os da rua.
- Sem conta, o plano fica num navegador só. Para levar a outro aparelho, use **Salvar uma cópia** em Ajustes.

## Próximos passos

- Usar dados oficiais de áreas de risco por município (CPRM/SGB, Cemaden) para deixar os riscos mais precisos que a média da região.
- Listar as UBS mais próximas a partir da base pública do CNES/DATASUS, em vez de abrir o mapa.
- Somar os alertas do Cemaden (risco de deslizamento e inundação) aos do INMET.
