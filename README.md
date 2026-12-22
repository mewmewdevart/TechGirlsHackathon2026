<div align="center">
  <img width="120" height="120" alt="Logotipo do Ponto Seguro" src="ponto-seguro-frontend/public/logo.svg" />
  <h1>Ponto Seguro</h1>
  <h3>Calma, nós temos um plano.</h3>
  <p><b>1º Hackathon Tech Girls · Saúde Pública · Dezembro de 2026</b></p>
  <p>Digite o <b>CEP</b> e <b>quantas pessoas moram com você</b>. Em 1 minuto, o app monta o <b>plano da família</b> para enchentes, deslizamentos, ventanias, calor, frio, seca e queimadas. <b>Sem cadastro, sem senha</b> e funciona <b>sem internet</b>.</p>
  <p>
    <a href="https://mewmewdevart.online/">Acessar o Ponto Seguro</a> ·
    <a href="https://github.com/mewmewdevart/TechGirlsHackathon2026">Código no GitHub</a> ·
    <a href="docs/video-pitch-ponto-seguro.mp4">Vídeo Pitch (1 min)</a> ·
    <a href="https://mewmewdevart.online/#/privacidade">Política de Privacidade</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Tema-Sa%C3%BAde%20P%C3%BAblica-4D5382?style=for-the-badge" alt="Tema Saúde Pública" />
    <img src="https://img.shields.io/badge/PWA-Funciona%20offline-4D5382?style=for-the-badge" alt="PWA que funciona offline" />
    <img src="https://img.shields.io/badge/React%2019%20%7C%20TypeScript-Vite%208-4D5382?style=for-the-badge" alt="React 19, TypeScript e Vite 8" />
    <img src="https://img.shields.io/badge/Testes-110%20unit%C3%A1rios%20%2B%205%20E2E-4D5382?style=for-the-badge" alt="110 testes unitários e 5 testes de ponta a ponta" />
  </p>
  <p>
    <a href="https://github.com/mewmewdevart/TechGirlsHackathon2026/actions/workflows/ci.yml"><img src="https://github.com/mewmewdevart/TechGirlsHackathon2026/actions/workflows/ci.yml/badge.svg" alt="CI: lint, testes, build, E2E e Lighthouse" /></a>
    <img src="https://img.shields.io/badge/Acessibilidade-100-446E3D?style=flat-square&logo=lighthouse&logoColor=white" alt="Lighthouse: Acessibilidade 100" />
    <img src="https://img.shields.io/badge/Boas%20pr%C3%A1ticas-100-446E3D?style=flat-square&logo=lighthouse&logoColor=white" alt="Lighthouse: Boas práticas 100" />
    <img src="https://img.shields.io/badge/SEO-100-446E3D?style=flat-square&logo=lighthouse&logoColor=white" alt="Lighthouse: SEO 100" />
    <img src="https://img.shields.io/badge/Desempenho-100%20computador%20%C2%B7%2089%20celular-446E3D?style=flat-square&logo=lighthouse&logoColor=white" alt="Lighthouse: Desempenho 100 no computador e 89 no celular" />
  </p>
</div>

<br>

## 📑 Sumário

- [🎬 Vídeo Pitch](#-vídeo-pitch)
- [📌 Resumo do Projeto](#-resumo-do-projeto) · [O problema em números](#o-problema-em-números)
- [✨ Principais Soluções e Diferenciais](#-principais-soluções-e-diferenciais)
- [🌍 Alinhamento com os ODS da ONU](#-alinhamento-com-os-ods-da-onu)
- [📁 Estrutura do Projeto](#-estrutura-do-projeto) · [Telas do app](#telas-do-app-18)
- [♿ Acessibilidade e Linguagem Simples](#-acessibilidade-e-linguagem-simples)
- [💻 Instalar no Celular e no Computador](#-instalar-no-celular-e-no-computador)
- [💾 Dados e Privacidade](#-dados-e-privacidade)
- [🛠️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [🚀 Como Executar Localmente](#-como-executar-localmente) · [Publicação na HostGator](#publicação-na-hostgator)
- [🧪 Engenharia e Qualidade](#-engenharia-e-qualidade) · [CI](#integração-contínua-github-actions) · [Testes](#testes-automatizados) · [Lighthouse](#lighthouse) · [Decisões de engenharia](#decisões-de-engenharia)
- [⚠️ Limites e Próximos Passos](#️-limites-e-próximos-passos)
- [💭 Bastidores: como foi criar o Ponto Seguro](#-bastidores-como-foi-criar-o-ponto-seguro)
- [👥 Autoria](#-autoria) · [🔗 Referências e Publicação](#-referências-e-publicação)

> [!TIP]
> **Roteiro rápido da demonstração (2 minutos, no celular ou no computador):** abra [mewmewdevart.online](https://mewmewdevart.online/) e toque ou clique em **Ver com uma família de exemplo**. **1)** Em **Meu plano**, veja o tempo ao vivo, os alertas oficiais do INMET e abra a **Mochila** calculada para 4 pessoas. **2)** Em **O que fazer**, abra **Inundações** e veja o que fazer antes, durante e depois. **3)** Em **Emergência**, escolha **Está na rua, no carro ou no transporte?**, depois **No carro**, **A água está subindo** e **Simular (demonstração)**. **4)** Instale o app: no computador, pelo ícone de instalar na barra de endereço do Chrome ou do Edge; no celular, pelo botão **Instalar** ou pelo menu do navegador. **5)** Desligue a internet (modo avião no celular, Wi-Fi ou cabo no computador) e abra o app de novo: tudo continua funcionando. **6)** No rodapé, abra **Agente de saúde**, monte a ficha de uma família e aponte a câmera do celular para o QR Code. Esse mesmo roteiro roda sozinho a cada push, num teste de ponta a ponta (veja [Engenharia e Qualidade](#-engenharia-e-qualidade)).

## 🎬 Vídeo Pitch

Apresentação rápida do **Ponto Seguro** em 56 segundos, mostrando o problema de saúde pública, o plano personalizado da família, os alertas do INMET, os guias de emergência, a acessibilidade e a instalação no celular ou na área de trabalho:



https://github.com/user-attachments/assets/9536b77e-c546-4ae0-af6e-4afac95dafda


> ▶️ Caso o player não apareça no navegador, [clique aqui para assistir ou baixar o vídeo pitch (MP4 · 56s)](docs/video-pitch-ponto-seguro.mp4).

## 📌 Resumo do Projeto

O **Ponto Seguro** é um app web instalável (PWA) feito para o **1º Hackathon Tech Girls**, com o tema **Saúde Pública**. Ele nasce de uma constatação simples: **o que falta não é alerta, é preparo**. Os alertas oficiais (INMET e SMS 40199 da Defesa Civil) avisam quando o perigo já está chegando. A maior parte dos desastres climáticos **volta na mesma época todo ano**, e quase ninguém usa esse tempo para preparar a casa, a mochila e a família, principalmente quem tem menos recursos.

O app responde a uma promessa: **"Diga onde você mora e quantas pessoas moram com você. O app diz o que preparar."** São 3 perguntas numa tela só, e o plano fica salvo no próprio aparelho, no celular ou no computador, sem conta, sem login e sem servidor.

- **Por que é saúde pública:** enchentes, calor e frio extremos matam e adoecem todo ano, e quem mais sofre são idosos, crianças e quem tem menos estudo. O Ponto Seguro faz **prevenção**, que é a base da atenção primária do SUS: prepara a família antes, para evitar afogamentos, leptospirose, desidratação e hipotermia, e menos gente precisar do posto ou da UPA depois. O **Modo Agente de Saúde** leva o plano para dentro da atenção primária: o agente comunitário de saúde monta a ficha das famílias da sua área na visita, e a tela **Quando procurar a UBS** diz, depois do desastre, quais sinais pedem o posto de saúde e quais pedem UPA ou 192.
- **Vale para o Brasil todo:** o tempo, os alertas oficiais e os riscos seguem a cidade da casa, e o link de orientação oficial leva à Defesa Civil do estado da pessoa.
- **Família de exemplo:** a cidade (Vale das Águas), os bairros, os postos, os nomes e os telefones são **fictícios**, como pede o regulamento. O tempo e os alertas do INMET mostrados nela são **reais, de uma cidade do RS**, e a tela avisa isso.

### O problema em números

- **Enchentes do Rio Grande do Sul, 2024:** 173 mortes, 806 pessoas feridas e 423.486 desalojadas até 10 de junho de 2024. ([OPAS/OMS](https://www.paho.org/en/health-emergencies/flooding-brazil-2024))
- **Leptospirose depois da enchente:** de 2 de maio a 6 de junho de 2024, o Lacen do RS confirmou **242 casos e 15 mortes**, metade dos casos do ano inteiro de 2023 (477 casos e 25 mortes) em pouco mais de um mês. Boa parte dos casos se evita com informação: não andar na água, usar bota e procurar o posto se tiver febre. ([Secretaria da Saúde do RS](https://saude.rs.gov.br/lacen-ja-analisou-quase-1-7-mil-casos-suspeitos-de-leptospirose), [base de 2023](https://estado.rs.gov.br/confirmado-segundo-obito-por-leptospirose-relacionado-as-enchentes))
- **Calor:** cerca de **120 mil mortes** no Brasil foram associadas a ondas de calor entre 2000 e 2019, e **80% eram pessoas com 65 anos ou mais**. O risco foi maior entre pessoas com menos escolaridade. (Estudo da Fiocruz e da UFBA, divulgado pelo [PNUD](https://www.undp.org/pt/brazil/news/brasil-registrou-120-mil-mortes-associadas-ondas-de-calor-em-20-anos))
- **Quem mora em área de risco:** **8,27 milhões de pessoas** moravam em áreas com risco de enchente e deslizamento nos 872 municípios monitorados pelo Cemaden; **9,2% eram crianças com menos de 5 anos e 8,5% eram idosos**. É o dado mais recente: vem do Censo de 2010. ([IBGE](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/21565-em-2010-brasil-tinha-8-3-milhoes-de-pessoas-morando-em-areas-com-risco-de-desastres-naturais))

| Desastre | Onde é mais comum | Riscos para a saúde | O que o Ponto Seguro faz |
| :--- | :--- | :--- | :--- |
| Enchente e alagamento | Todo o país, com cheias longas no Norte | Afogamento, leptospirose, diarreia, tétano | Sinais da leptospirose e quando ir ao posto; o que fazer no carro ou na rua com a água subindo |
| Deslizamento | Encostas e morros, principalmente no Sudeste e no Sul | Soterramento, ferimentos | Sinais de que a terra vai ceder; rota de saída no plano da família |
| Temporal, vendaval e granizo | Sul e Sudeste | Ferimentos, choque elétrico, falta de energia | Alerta do INMET para a cidade; cuidado com fio caído e árvore |
| Onda de calor | Todo o país | Desidratação, insolação, infarto e AVC | Aviso de calor extremo pela previsão; quem da casa precisa de mais cuidado |
| Frio intenso | Sul e serras do Sudeste | Hipotermia, doenças respiratórias, intoxicação por braseiro | Aviso de frio; nunca usar braseiro em quarto fechado |
| Seca e estiagem | Nordeste e Norte | Falta de água, diarreia | Como guardar e tratar a água |
| Queimadas e fumaça | Norte e Centro-Oeste | Crises de asma e bronquite | Qualidade do ar ao vivo e o que deve fazer quem tem asma |

#### Meu plano com a família de exemplo

<img width="1440" height="900" alt="Tela Meu plano do Ponto Seguro com a família de exemplo em Vale das Águas: cartão do tempo ao vivo com ilustração noturna, previsão de 8 dias, alertas oficiais de tempestade do INMET, canais da Defesa Civil do RS e missão da semana" src="docs/prints/meu-plano.png" />

#### Boas-vindas: três perguntas numa tela só

<img width="1440" height="900" alt="Tela de boas-vindas com a mascote Capi, a faixa Em perigo agora com o botão Ligar 193, a pergunta Onde você mora com o campo de CEP e o botão Ver com uma família de exemplo" src="docs/prints/boas-vindas.png" />

#### No celular: plano, passos e mochila

<img width="1266" height="892" alt="Três telas do Ponto Seguro no celular: Meu plano com o tempo ao vivo, Passos com 5 de 29 feitos e Mochila de emergência para 4 pessoas com 48 litros de água" src="docs/prints/celular-plano.png" />


## ✨ Principais Soluções e Diferenciais

- **Plano feito para a família:** a água, a comida e os itens especiais (fraldas, remédios, ração) da **Mochila de emergência** mudam conforme quem mora na casa: pessoa idosa, criança, bebê, grávida, quem toma remédio todo dia, pessoa com deficiência e bicho de estimação. Os **Passos** vêm em ordem, com prazo, e o **Plano familiar de emergência** reúne contatos, pontos de encontro e quem cuida de quem, pronto para imprimir.
- **Tempo e alerta oficial da cidade:** o cartão do tempo tem **18 ilustrações** que mudam com o céu e a hora do dia, previsão de **8 dias** e qualidade do ar. Os **alertas do INMET** que valem para a cidade aparecem no topo, com o nível de perigo, o horário e o guia certo. Os avisos calculados pelo app dizem **"Previsão do app · não é alerta oficial"** e somem quando o INMET já tem um alerta do mesmo tipo no mesmo dia.
- **12 guias de antes, durante e depois:** Inundações, Tempestades, Vendaval, Deslizamentos, Calor extremo, Baixas temperaturas, Estiagem, Incêndios florestais, Dengue, Queda de energia, Afogamento e Produtos perigosos. Cada um traz os **sinais que pedem socorro na hora** e o bloco **Cuide da saúde depois** (leptospirose, desidratação, hipotermia, dengue, tétano, remédios de geladeira e saúde mental com o CVV 188).
- **Modo Agente de Saúde (ACS):** o agente comunitário de saúde responde as 3 perguntas pela família que está visitando e recebe uma **ficha para imprimir**: prioridade na visita (casa em área de risco, pessoa idosa que mora sozinha, bebê, grávida, pessoa com deficiência), riscos da região, primeiros passos, mochila calculada e os sinais para procurar a UBS. Um **QR Code** abre o plano no celular da família, que só salva se quiser. Funciona sem internet, não pede nome nem telefone e não muda o plano do próprio agente.
- **Quando procurar a UBS:** depois de enchente, calor, frio ou fumaça, 8 situações (leptospirose, diarreia e desidratação, insolação, hipotermia, fumaça, dengue, machucados e bichos peçonhentos, saúde mental) dizem o que fazer **em casa**, quando **procurar a UBS** e quando ir **à UPA ou ligar 192**, com as da região da casa primeiro e o que levar ao posto.
- **Ajuda também fora de casa:** na rua, no carro, no transporte ou num prédio, dois toques mostram o que fazer agora (16 combinações). O botão **Mostrar onde estou** usa o GPS, que funciona sem internet, para ditar a posição ao 193 ou mandar por SMS, e mostra os alertas oficiais daquele ponto.
- **Link oficial pelo estado da casa:** quem mora em SP vai para a página do SP Sempre Alerta daquele guia; quem mora em outro estado vai para a Defesa Civil de lá (25 das 27 unidades da federação, conferidas em dezembro de 2026); sem endereço, vai para a Defesa Civil Nacional.
- **Instala no celular e no computador:** o app vira um ícone na tela inicial do celular ou um atalho na área de trabalho do computador, abre em janela própria e funciona em **modo avião** depois do primeiro acesso. O plano vai para outro aparelho por um arquivo de cópia, sem conta.
- **Simples para qualquer pessoa:** frases curtas, a mascote **Capi** (capivara de capa de chuva, personagem original em SVG), botão **Ouvir** em todas as telas importantes e **Ajustes de leitura** a um toque.
- **Sem jogo onde não deve ter:** a única gamificação é a missão da semana, sem punição. Não há ranking nem pontos nas telas de emergência.

#### Guia de Inundações

<img width="1440" height="900" alt="Guia de Inundações com botões grandes para 193, 199 e 192, abas Antes, Durante e Depois com quatro passos numerados e o quadro Procure ajuda na hora se com os sinais da leptospirose" src="docs/prints/guia-enchente.png" />

#### Emergência: os números em cartões grandes

<img width="1440" height="900" alt="Tela Emergência no computador com os números 192 SAMU, 193 Bombeiros, 199 Defesa Civil e 190 Polícia Militar em cartões vermelhos, os atalhos Está na rua, no carro ou no transporte e Quando procurar a UBS ou a UPA, a dica da Capi sobre o que dizer ao ligar e a UPA e o abrigo mais perto" src="docs/prints/emergencia.png" />

#### Estou fora de casa: no carro, com a água subindo

<img width="1440" height="900" alt="Tela Estou fora de casa com os seis passos para quem está no carro com a água subindo e a posição simulada no centro de Porto Alegre, com os botões Mandar por SMS, Ouvir os números, Copiar e Ver no mapa" src="docs/prints/fora-de-casa.png" />

#### No celular: O que fazer, Emergência e Plano familiar

<img width="1266" height="892" alt="Três telas do Ponto Seguro no celular: O que fazer com os guias mais prováveis da região, Emergência com os números 192, 193, 199 e 190 em cartões vermelhos e Plano familiar de emergência com contatos" src="docs/prints/celular-ajuda.png" />

#### Quando procurar a UBS

<img width="1440" height="900" alt="Tela Quando procurar a UBS com os botões 192 e 193, os quadros UBS para o que pode esperar o posto abrir e UPA ou 192 para sinais de perigo, as oito situações e o cartão da leptospirose dividido em Em casa, Procure a UBS se e Vá à UPA ou ligue 192 se" src="docs/prints/quando-procurar-ubs.png" />

#### Modo Agente de Saúde: a ficha da família e o QR Code

<img width="1440" height="900" alt="Ficha da família de Sarandi, Porto Alegre, montada pelo agente comunitário de saúde: cartão com 2 pessoas, uma idosa e um bebê, e Prioridade alta na visita; ao lado, o cartão Passe o plano para a família com o QR Code e os botões Enviar para a família e Copiar link; abaixo, os riscos da região e os primeiros passos" src="docs/prints/modo-agente-saude.png" />

#### No celular: UBS, ficha do agente e o plano chegando na família

<img width="1266" height="892" alt="Três telas do Ponto Seguro no celular: Quando procurar a UBS com os quadros UBS e UPA e os atalhos com ícone de cada situação, a Ficha da família do agente de saúde com a prioridade da visita e o QR Code, e O plano da sua casa chegou com o botão Salvar o plano neste aparelho" src="docs/prints/celular-saude.png" />


## 🌍 Alinhamento com os ODS da ONU

O Ponto Seguro está alinhado aos **Objetivos de Desenvolvimento Sustentável (ODS)** da Agenda 2030 da ONU. Ele não tem certificação oficial: a tabela abaixo mostra, meta por meta, o que o app faz para cada objetivo.

### Objetivos principais

| ODS | Meta | Como o Ponto Seguro contribui |
| :--- | :--- | :--- |
| **ODS 3 · Saúde e Bem-Estar** | **3.d:** reforçar a capacidade de alerta precoce, redução e gerenciamento de riscos à saúde | A tela **Quando procurar a UBS** separa o que fazer em casa, o que pede posto de saúde e o que pede UPA ou 192 em 8 situações depois de desastres (leptospirose, diarreia, calor, frio, fumaça, dengue, machucados e saúde mental). O **Modo Agente de Saúde** leva o plano para a visita do ACS e mostra a prioridade de cada casa |
| **ODS 11 · Cidades e Comunidades Sustentáveis** | **11.5:** reduzir as mortes e o número de pessoas afetadas por desastres, com foco nas pessoas pobres e em situação de vulnerabilidade | Plano da família com **mochila de emergência**, passos, lugar de encontro e rota de saída. Os **12 guias** dizem o que fazer antes, durante e depois de cada desastre, e a tela **Estou fora de casa** ajuda quem está na rua, no carro ou no transporte |
| **ODS 13 · Ação Contra a Mudança Global do Clima** | **13.1:** reforçar a resiliência e a adaptação a riscos climáticos e desastres naturais · **13.3:** melhorar a educação e a conscientização sobre adaptação, redução de impacto e alerta precoce | **Alertas oficiais do INMET** para a cidade, previsão de 8 dias, qualidade do ar e o canal **SMS 40199** da Defesa Civil. Os guias são escritos em linguagem simples, para preparar a casa antes do perigo chegar |

### Objetivos relacionados

| ODS | Meta | Como o Ponto Seguro contribui |
| :--- | :--- | :--- |
| **ODS 1 · Erradicação da Pobreza** | **1.5:** construir a resiliência das pessoas pobres e em situação de vulnerabilidade a eventos extremos ligados ao clima | É gratuito, sem cadastro e funciona **sem internet** depois do primeiro acesso. A mochila começa pelos itens **“de graça”**, e o resto pode ser comprado aos poucos |
| **ODS 10 · Redução das Desigualdades** | **10.2:** promover a inclusão social de todas as pessoas, independentemente de idade, deficiência ou outra condição | Frases curtas, botão **Ouvir** e **Ajustes de leitura** (tamanho do texto, alto contraste, espaço entre linhas). O plano muda conforme quem mora na casa: pessoa idosa, criança, bebê, gestante, quem toma remédio todo dia e pessoa com deficiência |

> Fonte das metas: [Nações Unidas Brasil, Objetivos de Desenvolvimento Sustentável](https://brasil.un.org/pt-br/sdgs).

## 📁 Estrutura do Projeto

O código segue o **Atomic Design**: peças pequenas formam peças maiores, e as telas só juntam organismos.

```text
TechGirlsHackathon2026/
├── .github/workflows/ci.yml        # CI: lint, testes, build, E2E e Lighthouse a cada push
├── docs/
│   ├── lighthouse/                 # Relatórios do Lighthouse (celular e computador) e resumo das notas
│   ├── publicacao-hostgator.md     # Passo a passo para publicar uma versão nova na HostGator
│   ├── teste-com-usuarios.md       # Roteiro para testar o app com pessoas da comunidade
│   ├── prints/                     # Prints das telas usados neste README
│   └── video-pitch-ponto-seguro.mp4 # Vídeo pitch de apresentação do projeto (56s)
├── ponto-seguro-frontend/
│   ├── public/                     # Ícones do PWA, logo, imagem de compartilhamento e .htaccess da HostGator
│   ├── src/
│   │   ├── app/                    # App (rotas) e o tipo do contexto das telas
│   │   ├── components/
│   │   │   ├── atoms/              # Botao, Cartao, Selo, Campos, Mascote, FundoTempo, ImagemGuia, MedidorAr…
│   │   │   ├── molecules/          # BotaoOuvir, Fala, Contador, Segmentado, TarefaItem, ItemKit, ListaAvisos…
│   │   │   ├── organisms/          # Cabecalho, Rodape, CartaoTempo, PrevisaoSemana, PassosGuia, OndeEstou…
│   │   │   └── templates/          # ModeloApp (topo, navegação e avisos) e ModeloPagina (título e voltar)
│   │   ├── pages/                  # As 18 telas (tabela abaixo)
│   │   ├── hooks/                  # Endereço pelo CEP, alertas da casa e avisos do tempo
│   │   ├── data/                   # Guias, passos, mochila, fora de casa, sinais de saúde, Defesa Civil e a cidade fictícia
│   │   ├── lib/                    # Regras sem interface: plano, clima, INMET, CEP, rotas, estado, busca, fala, som, leitura
│   │   └── styles/index.css        # Tailwind, tokens da identidade (@theme) e base
│   ├── tests/                      # 110 testes unitários com Vitest
│   ├── e2e/                        # 5 testes de ponta a ponta com Playwright (roteiro da demo, offline e falha de carregamento)
│   ├── scripts/lighthouse.mjs      # Mede o build com o Lighthouse e salva os relatórios
│   ├── playwright.config.ts        # Celular emulado, build de produção e service worker ligado
│   ├── .env.production             # Endereço do site usado no build (https://mewmewdevart.online/)
│   └── vite.config.ts              # React, Tailwind, PWA, SEO e Vitest
└── README.md
```

### Telas do app (18)

| Tela | Rota | O que faz |
| :--- | :--- | :--- |
| Boas-vindas | `#/inicio` (sem plano) | As 3 perguntas: onde mora, quem mora na casa e se a casa fica perto de rio, morro ou rua que já alagou (`BoasVindas.tsx`) |
| Plano pronto | `#/pronto` | Resumo do plano recém-criado e o primeiro passo (`PlanoPronto.tsx`) |
| Meu plano | `#/inicio` | Tempo ao vivo, previsão de 8 dias, avisos, qualidade do ar, progresso e missão da semana (`Inicio.tsx`) |
| Passos | `#/preparo` | Tarefas em ordem, com prazo, separadas em Agora e Depois, com leitura em voz alta e impressão (`Passos.tsx`) |
| Mochila de emergência | `#/kit` | Itens e quantidades calculados pelo número de pessoas, com leitura em voz alta e lista para imprimir (`Mochila.tsx`) |
| Plano familiar | `#/plano` | Contatos, pontos de encontro e quem cuida de quem, com leitura em voz alta e versão para imprimir (`PlanoFamiliar.tsx`) |
| O que fazer | `#/guias` | Os 12 guias, com os riscos mais comuns da região no topo (`Guias.tsx`) |
| Guia | `#/guias/enchente` | Antes, durante e depois, sinais de socorro e cuidados com a saúde (`Guia.tsx`) |
| Emergência | `#/emergencia` | 192, 193, 199 e 190 em botões grandes e mapa de posto, UPA e abrigo perto do CEP (`Emergencia.tsx`) |
| Estou fora de casa | `#/fora` | O que fazer agora pelo lugar e pela situação, GPS e alertas do ponto (`ForaDeCasa.tsx`) |
| Quando procurar a UBS | `#/saude` | Sinais de saúde depois do desastre: o que fazer em casa, quando ir à UBS e quando ir à UPA ou ligar 192 (`QuandoProcurarUbs.tsx`) |
| Modo Agente de Saúde | `#/acs` | O agente comunitário de saúde monta a ficha de uma família, com prioridade na visita, impressão e QR Code (`ModoAcs.tsx`) |
| Receber plano | `#/receber/…` | Abre pelo QR Code do agente, mostra as respostas e só salva se a família pedir (`ReceberPlano.tsx`) |
| Avisos | `#/avisos` | Alertas oficiais do INMET e avisos calculados pela previsão (`Avisos.tsx`) |
| Pesquisar | `#/pesquisar` | Busca em guias, passos e itens da mochila, sem ligar para acentos (`Pesquisar.tsx`) |
| Ajustes de leitura | `#/leitura` | Tamanho do texto, alto contraste, links, animações e espaço entre linhas (`Leitura.tsx`) |
| Ajustes | `#/ajustes` | Mudar a casa, ativar/desativar o som das notificações, salvar e abrir uma cópia do plano, instalar o app e apagar os dados (`Ajustes.tsx`) |
| Política de Privacidade | `#/privacidade` | O que fica no aparelho, o que sai e para qual serviço (`Privacidade.tsx`) |


## ♿ Acessibilidade e Linguagem Simples

| Recurso | Como funciona |
| :--- | :--- |
| **Ajustes de leitura** (`Aa` no topo) | Texto de 90% a 150%, alto contraste, links destacados, menos animação e mais espaço entre linhas. Ficam salvos no aparelho e valem para todas as telas |
| **Fonte** | Atkinson Hyperlegible Next, criada pelo Braille Institute para pessoas com baixa visão, guardada para uso offline |
| **Ouvir** | Leitura em voz alta (Web Speech API) dos passos, da mochila, do plano familiar, dos guias, dos números de emergência e da posição do GPS |
| **Teclado e leitor de tela** | HTML semântico, link "Pular para o conteúdo", `fieldset` e `legend` nas perguntas, `aria-pressed` nos botões de escolha e skeletons anunciados como "Carregando…" |
| **Toque e contraste** | Áreas de toque com pelo menos 44 px, foco visível e contraste AA |
| **Movimento, som e impressão** | Respeita `prefers-reduced-motion`, toca aviso sonoro offline nas notificações (configurável em Ajustes) e tem versão para impressão dos passos, da mochila e do plano familiar |

- **Linguagem simples:** frases curtas e palavras do dia a dia. "Perigo Potencial" do INMET aparece como **Atenção**; o índice de qualidade do ar virou **"Nota do ar (quanto menor, melhor)"**; a precisão do GPS virou **"Pode errar até 40 metros"**.
- **A Capi:** a mascote é uma capivara, bicho bem brasileiro que vive perto de rios e sabe lidar com a água que sobe. Ela aparece onde tem uma dica útil, com uma pose ligada ao assunto da tela: acenando nas boas-vindas, ao telefone na Emergência, com a prancheta no Plano familiar.
- **Celular e computador:** barra inferior no celular e abas no topo a partir de 1024 px. Quando o topo fica apertado, o nome "Ponto Seguro" some e fica só o logo.

#### Ajustes de leitura

<img width="1440" height="900" alt="Página Ajustes de leitura com os botões A menos e A mais para o tamanho do texto, as opções de alto contraste, destacar links, reduzir animações e espaço entre linhas, e um texto de exemplo" src="docs/prints/ajustes-de-leitura.png" />


## 💻 Instalar no Celular e no Computador

O Ponto Seguro é um **PWA**: dá para instalar como app, sem loja, e abrir depois pelo ícone, mesmo sem internet. Quando o navegador permite, aparece o botão **Instalar** em Meu plano e em Ajustes. Quando não, Ajustes mostra o passo a passo certo para o aparelho.

| Onde | Como instalar | Onde fica depois |
| :--- | :--- | :--- |
| **Computador** (Chrome ou Edge, Windows, Mac ou Linux) | Ícone de instalar no fim da barra de endereço, ou menu do navegador → **Instalar Ponto Seguro** | Atalho na **área de trabalho** e no menu Iniciar, em janela própria |
| **Mac** (Safari) | Menu **Arquivo → Adicionar ao Dock** | Ícone no Dock |
| **Android** (Chrome) | Botão **Instalar**, ou menu ⋮ → **Instalar app** | Ícone na tela inicial |
| **iPhone e iPad** (Safari) | **Compartilhar → Adicionar à Tela de Início** | Ícone na tela inicial |
| **Firefox** | Não instala apps: abra no Chrome ou no Edge, ou salve nos favoritos | — |

- **Atalhos:** clicando com o botão direito no ícone (computador) ou segurando o ícone (Android), aparecem **Emergência**, **Estou fora de casa** e **O que fazer**.
- **O plano fica no aparelho:** o app instalado usa os mesmos dados do site no mesmo navegador. No **iPhone**, o app instalado guarda os dados separado do Safari, então o melhor é criar o plano já pelo ícone, ou levar o plano com **Salvar uma cópia** e **Abrir uma cópia**.
- **Do celular para o computador (e vice-versa):** em Ajustes, **Salvar uma cópia** baixa um arquivo `.json`; no outro aparelho, **Abrir uma cópia** carrega o mesmo plano, sem conta.

### Como o PWA funciona por dentro

- **Precache no primeiro acesso:** o Service Worker gerado pelo `vite-plugin-pwa` (Workbox) guarda localmente o código, a fonte Atkinson Hyperlegible Next, os ícones e as ilustrações `.webp`, deixando de fora arquivos que só servem para compartilhamento ou loja (`og-1200x630.png` e `screenshots/`) para manter o cache leve. Assim que termina, o app avisa que já funciona sem internet (`onOfflineReady`).
- **Experiência offline real:** quando o aparelho perde o sinal, o app identifica o estado offline, exibe um aviso claro no topo e continua funcionando normalmente com as rotas em hash. O plano da família, a mochila, os 12 guias, o GPS, o QR Code do Modo Agente de Saúde e o som das notificações operam sem internet, enquanto a última previsão do tempo e os últimos alertas do INMET continuam visíveis a partir do `localStorage`, indicando quando foram atualizados.
- **Instalação adaptada a cada aparelho:** o `manifest.webmanifest` inclui `display: standalone`, ícones padrão e `maskable`, `screenshots` para computador e celular e os 3 atalhos rápidos. O app captura `beforeinstallprompt` globalmente para oferecer o botão **Instalar** em qualquer tela e detecta o dispositivo (Android, iPhone/iPad, Safari no Mac, Firefox ou desktop) para mostrar o passo a passo certo quando o navegador não exibe o botão nativo.
- **Atualizações e persistência:** o Service Worker usa `autoUpdate` para baixar novas versões automaticamente, há proteção contra chunks antigos após um novo deploy (`vite:preloadError`), o `.htaccess` força HTTPS e desativa cache de `index.html`, `sw.js` e `manifest.webmanifest`, e em **Ajustes** a pessoa pode pedir armazenamento persistente (`navigator.storage.persist()`) para o navegador não apagar o plano quando faltar espaço.

## 💾 Dados e Privacidade

**Não tem login nem banco de dados.** Tudo o que a pessoa responde fica no navegador dela.

| Onde fica | Chave | O que guarda |
| :--- | :--- | :--- |
| `localStorage` | `meu-ponto-seguro:v1` | Endereço, pessoas da casa, passos feitos, mochila, plano familiar, ajustes de leitura, preferência de som das notificações e um ponto aproximado da casa (cerca de 1 km) para buscar o tempo |
| `localStorage` | `meu-ponto-seguro:clima`, `meu-ponto-seguro:inmet` | Última previsão e últimos alertas, para aparecerem sem internet com o horário da atualização |
| `localStorage` | `meu-ponto-seguro:avisos-lidos` | Quais avisos a pessoa já viu, para o número do sino |
| Cache do service worker | `workbox-precache-v2` | O app inteiro (código, fonte, ilustrações e ícones) para funcionar sem internet |

- **O que sai do aparelho:** só o **CEP**, enviado ao ViaCEP (cidade) e à BrasilAPI (posição do CEP) quando a pessoa digita. Antes de buscar a previsão no Open-Meteo, o app **arredonda a posição para cerca de 1 km**. Nomes e telefones do plano familiar nunca saem.
- **Só quando a pessoa toca:** o SMS 40199 leva o CEP à Defesa Civil, os links de mapa levam o CEP (ou o bairro e a cidade) ao Google Maps, e o botão de WhatsApp abre o canal oficial do estado.
- **GPS:** só é pedido quando a pessoa toca em **Mostrar onde estou**. Fica apenas na tela e não é salvo nem enviado; os alertas daquele ponto são escolhidos no aparelho. Só sai se a pessoa mandar por SMS, copiar, abrir no mapa ou usar **Ouvir os números** num aparelho cuja voz depende da internet.
- **Alertas oficiais:** a lista de avisos ativos do INMET é baixada inteira, sem nenhum dado da pessoa, e filtrada no aparelho pela cidade.
- **Avisos do app:** calculados pela previsão com regras simples (chuva de 30 mm ou mais, máxima de 34 °C ou mais, rajadas de 60 km/h ou mais). Não são oficiais, e cada cartão diz isso.

> [!TIP]
> Quer saber como os dados são usados? Leia a [Política de Privacidade](https://mewmewdevart.online/#/privacidade) do app, escrita em linguagem simples.

#### Avisos do tempo

<img width="1440" height="900" alt="Página Avisos do tempo com dois alertas oficiais de tempestade do INMET e um aviso de calor extremo marcado como previsão do app, não é alerta oficial" src="docs/prints/avisos.png" />


## 🛠️ Tecnologias Utilizadas

| Camada | Escolha | Por quê |
| :--- | :--- | :--- |
| Interface | React 19 + TypeScript | Componentes tipados e fáceis de manter |
| Estilo | Tailwind CSS v4 (plugin do Vite) | Tokens da identidade no `@theme`, só classes utilitárias e container queries |
| Build | Vite 8 | Gera arquivos estáticos que rodam na HostGator sem Node no servidor |
| PWA | vite-plugin-pwa (Workbox) | Manifest, service worker e cache offline gerados no build |
| Estado | `useSyncExternalStore` + `localStorage` | Sem backend, com sincronização entre abas |
| Rotas | Hash router próprio | Funciona em qualquer pasta e offline, sem configurar o servidor |
| Ícones | lucide-react | Ícones SVG que entram no bundle e funcionam offline |
| Testes | Vitest | Regras do plano, clima, alertas, rotas e conteúdo testados sem navegador |
| Testes de ponta a ponta | Playwright | O roteiro da demonstração num celular emulado, no build de produção, inclusive sem internet |
| Qualidade medida | Lighthouse | Desempenho, acessibilidade, boas práticas e SEO no celular e no computador |
| Integração contínua | GitHub Actions | Lint, testes, build, E2E e Lighthouse a cada push |
| QR Code | qrcode-generator | Gera o QR Code do Modo Agente de Saúde no próprio aparelho, sem internet e sem enviar dados |

**APIs públicas, gratuitas e sem chave:** [ViaCEP](https://viacep.com.br) e [BrasilAPI](https://brasilapi.com.br) (endereço e posição do CEP), [Open-Meteo](https://open-meteo.com) (previsão, qualidade do ar e coordenadas da cidade) e [INMET](https://portal.inmet.gov.br) (alertas oficiais ativos).

**Conteúdo dos guias:** os nomes e a estrutura seguem as orientações da Defesa Civil de São Paulo no [SP Sempre Alerta](https://www.spsemprealerta.sp.gov.br/) (Fique alerta, antes, durante e depois), reescritas em frases curtas. A regra dos links oficiais por estado fica em `src/data/defesaCivil.ts`.


## 🚀 Como Executar Localmente

**Pré-requisitos:** Git e **Node.js 20.19+ ou 22.12+** (com npm), a versão que o Vite 8 pede.

1. Clone o repositório e entre na pasta do app:

   ```bash
   git clone https://github.com/mewmewdevart/TechGirlsHackathon2026.git
   cd TechGirlsHackathon2026/ponto-seguro-frontend
   ```

2. Instale as dependências e abra o modo de desenvolvimento:

   ```bash
   npm install
   npm run dev
   ```

   Acesse `http://localhost:5173/` no navegador.

3. Para testar como no site publicado, com o service worker e o modo offline:

   ```bash
   npm run build
   npm run preview
   ```

   Acesse `http://localhost:4173/`. O `preview` usa a mesma política de segurança (CSP) da HostGator.

4. Para rodar os testes de ponta a ponta e medir com o Lighthouse:

   ```bash
   npx playwright install chromium   # só na primeira vez
   npm run test:e2e                  # sobe o build e roda o roteiro da demo
   npx vite preview --port 4173      # em outro terminal, para o Lighthouse
   npm run lighthouse                # salva os relatórios em docs/lighthouse
   ```

- **Família de exemplo:** na tela inicial, toque em **Ver com uma família de exemplo** para ver o app completo sem digitar nada.
- **Como recomeçar:** em **Ajustes**, toque em **Apagar meus dados**, ou limpe os dados do site no navegador.

### Publicação na HostGator

O app está no ar em **https://mewmewdevart.online/**, numa hospedagem compartilhada comum. É um site estático: o `npm run build` gera a pasta `dist/` e ela vai direto para o `public_html`, sem Node, PHP nem banco de dados no servidor.

- **Segurança:** o `.htaccess` força `https://` e envia HSTS, uma CSP que só libera as APIs usadas, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` e uma `Permissions-Policy` que só permite o GPS.
- **Atualização do PWA:** arquivos com hash no nome ficam em cache por 1 ano; `index.html`, `sw.js` e o manifest nunca ficam. Assim a versão nova chega sozinha a quem já instalou o app.

O passo a passo completo, com o que conferir no cPanel e o que não apagar no servidor, está em [`docs/publicacao-hostgator.md`](docs/publicacao-hostgator.md).


## 🧪 Engenharia e Qualidade

Um app de emergência não pode falhar na hora em que a pessoa mais precisa. Por isso, toda mudança passa por quatro portões automáticos antes de chegar ao site: **lint, testes, build e o roteiro da demonstração rodando sozinho num celular emulado**, mais a medição do Lighthouse.

| Indicador | Resultado |
| :--- | :--- |
| Testes unitários (Vitest) | **110 passando**, em 7 arquivos |
| Testes de ponta a ponta (Playwright) | **5 passando**: roteiro da demo, modo offline, Quando procurar a UBS, Modo Agente de Saúde e tela que não carrega |
| Lighthouse no computador | **100** em Desempenho, Acessibilidade, Boas práticas e SEO |
| Lighthouse no celular | **89** em Desempenho e **100** em Acessibilidade, Boas práticas e SEO |
| Tipagem | TypeScript em modo `strict`, sem `any` solto |
| Telas | 18, em hash router próprio, com as secundárias carregadas sob demanda |

### Integração contínua (GitHub Actions)

O arquivo [`.github/workflows/ci.yml`](.github/workflows/ci.yml) roda em todo push e pull request, com três jobs em paralelo:

| Job | O que faz | Se falhar |
| :--- | :--- | :--- |
| **Lint, testes e build** | `npm run lint`, `npm test` (Vitest) e `npm run build` (checagem de tipos com `tsc -b` e build de produção) | O selo **CI** do topo fica vermelho |
| **Roteiro da demonstração** | Instala o Chromium e roda `npm run test:e2e` (Playwright) contra o build de produção | Guarda o relatório do Playwright, com o rastro de cada passo, por 7 dias |
| **Lighthouse** | Sobe o build, mede no celular e no computador e escreve as notas no resumo da execução | Guarda os relatórios HTML por 14 dias |

### Testes automatizados

Na pasta `ponto-seguro-frontend`:

```bash
npm test           # Vitest: regras, conteúdo e rotas
npm run test:e2e   # Playwright: o roteiro da demo no build de produção
npm run lint       # ESLint
npm run build      # checagem de tipos (tsc -b) e build de produção
```

**Testes de ponta a ponta** ([`e2e/roteiro-demo.pw.ts`](ponto-seguro-frontend/e2e/roteiro-demo.pw.ts)), num Pixel 7 emulado e com **todas as APIs externas bloqueadas**, para provar que a demo não depende do tempo, do INMET nem do CEP:

| Teste | O que prova |
| :--- | :--- |
| Roteiro da demonstração | Família de exemplo → Meu plano → Mochila com **48 litros** de água para 4 pessoas → guia de Inundações → Emergência → **no carro, com a água subindo** |
| Modo offline | Espera o service worker assumir, **desliga a internet**, recarrega e abre o plano, a mochila, o guia e a tela de saúde |
| Quando procurar a UBS | Pela Emergência, abre a tela e mostra primeiro os sinais da região da casa (leptospirose no Sul) |
| Modo Agente de Saúde | Monta a ficha sem CEP, confere a **prioridade alta** e o QR Code, copia o link e abre o plano numa aba nova, como no celular da família, até salvar |
| Tela que não carrega | Bloqueia o arquivo da Mochila e confere que, no lugar da tela em branco, aparece **Esta tela não abriu** com os botões **193** e **192**, e que o menu continua levando a outras telas |

**Testes unitários** (Vitest):

| Arquivo | Casos | Cobertura |
| :--- | :---: | :--- |
| `tests/plano.test.ts` | 54 | CEP, lugar do plano, pessoas na casa, passos, formulário, área de risco, alerta do momento, cópia de segurança, leitura rápida dos guias, navegação em 3 abas, tempo ao vivo (Open-Meteo), pesquisa, alertas oficiais do INMET, saúde depois do desastre e coordenadas por CEP |
| `tests/fora.test.ts` | 19 | Estou fora de casa (conteúdo, posição e rota), dados desatualizados sem internet, Política de Privacidade, pesquisa e avisos em página própria, cores da Capi e avisos do app que não repetem os oficiais |
| `tests/leitura.test.ts` | 7 | Ajustes de leitura e preferências do aparelho: tamanhos, limites, migração da opção antiga, classes aplicadas e som das notificações |
| `tests/instalar.test.ts` | 3 | Instalação no celular e no computador: reconhece o aparelho (iPhone, Android, Chrome/Edge, Safari no Mac, Firefox) e mostra o passo a passo e onde fica o atalho |
| `tests/acs.test.ts` | 13 | Modo Agente de Saúde: código do QR Code (ida e volta, acentos, sem nome nem rua, recusa de código quebrado), perfil gerado com passos e mochila, prioridade na visita e rotas novas |
| `tests/saude.test.ts` | 10 | Quando procurar a UBS: todo sinal tem UBS, urgência e fonte, guias citados existem, sinais por região, alertas para grávida, bebê e idoso e busca das páginas novas |
| `tests/defesaCivil.test.ts` | 4 | Link oficial pelo estado da casa: SP Sempre Alerta, portais estaduais, Defesa Civil Nacional e estados sem portal |

### Lighthouse

Medido no build de produção com o Lighthouse 13, no celular (Moto G Power emulado, rede 4G lenta) e no computador. Os relatórios completos estão em [`docs/lighthouse/`](docs/lighthouse/) e são refeitos pelo CI a cada push.

| Aparelho | Desempenho | Acessibilidade | Boas práticas | SEO |
| :--- | :---: | :---: | :---: | :---: |
| Computador | **100** | **100** | **100** | **100** |
| Celular | **89** | **100** | **100** | **100** |

- **O que a medição mudou no app:** a primeira medição deu 77 em Desempenho e 96 em Acessibilidade no celular. O Lighthouse apontou um texto do rodapé com contraste de 4,38:1, abaixo do mínimo de 4,5:1, e um único arquivo de JavaScript de 550 KB. O contraste foi corrigido e as telas secundárias passaram a carregar só quando abertas, o que levou o arquivo inicial a 400 KB. O service worker continua guardando todas as telas para o modo offline.
- **Sobre PWA:** o Lighthouse deixou de dar nota de PWA na versão 12. A instalação e o modo offline são checados pelo teste de ponta a ponta, que desliga a internet de verdade.
- **Desempenho no celular varia** de uma medição para outra, porque o Lighthouse simula um aparelho mais lento.

### Decisões de engenharia

- **Offline primeiro:** o app inteiro (código, fonte, ilustrações e guias) fica no cache do service worker. O tempo e os alertas são guardados com o horário e, sem internet, a tela avisa que podem ter mudado.
- **Privacidade por padrão:** sem backend, sem conta e sem banco. A posição da casa é arredondada para cerca de 1 km antes de buscar o tempo, e o QR Code do Modo Agente de Saúde leva o código depois do `#`, parte do link que o navegador não manda ao servidor.
- **Regras separadas da interface:** prioridade dos passos, mochila, riscos e prioridade na visita do agente ficam em `src/lib`, como funções puras, e por isso são testadas sem navegador.
- **Atomic Design:** átomos, moléculas, organismos, templates e páginas. As telas só juntam peças prontas, o que deixa a acessibilidade igual em todo o app.
- **Falha sem tela em branco:** cada tela carrega sob demanda e fica dentro de um limite de erro. Se o arquivo não chegar, o app recarrega uma vez para pegar a versão nova e, se ainda falhar, mostra o aviso com os números de emergência.
- **Conteúdo como dado:** guias, passos, mochila e sinais de saúde ficam em `src/data`, com a fonte oficial de cada um. Os testes conferem que todo sinal de saúde tem quando ir à UBS, quando é urgente e de onde veio a informação.

## ⚠️ Limites e Próximos Passos

- **O app não substitui profissionais de saúde, a UBS nem os alertas da Defesa Civil.** Ele não faz diagnóstico e não indica remédios nem doses. Antes de um uso real, o conteúdo dos guias precisa ser validado por profissionais.
- Os riscos de um endereço real são os mais comuns da região, não os da rua. O app indica a Defesa Civil (199) para saber os riscos do bairro.
- Sem conta, o plano fica num navegador só. Para levar a outro aparelho, use **Salvar uma cópia** em Ajustes.

**Próximos passos:** usar a setorização de áreas de risco do Serviço Geológico do Brasil (SGB/CPRM) e o monitoramento do Cemaden para deixar os riscos mais precisos e avisar no modo **Estou fora de casa** quando a pessoa estiver perto de uma área de risco; listar as UBS mais próximas pela base do CNES/DATASUS; e somar os alertas do Cemaden aos do INMET.

**Outros idiomas (espanhol e inglês):** ficou para depois do hackathon, de propósito. O app é feito de orientações de segurança e saúde, e um erro de tradução numa orientação de enchente ou de leptospirose é pior do que não traduzir. Além disso, os alertas do INMET, os links da Defesa Civil e o SMS 40199 só existem em português. O plano é este:

1. **Espanhol primeiro**, pensando em quem chegou ao Brasil vindo de outros países da América do Sul. Muitos imigrantes venezuelanos vivem no Norte (Roraima e Amazonas), justamente onde as cheias são longas, e há também as cidades de fronteira com Bolívia e Paraguai.
2. **Começar pelo que salva vida:** Emergência, Estou fora de casa e os sinais de socorro dos guias, que têm pouco texto. Depois, o resto dos guias, a mochila e os passos.
3. **Inglês por último**, para turistas e visitantes.
4. **Revisão por falantes nativos** antes de publicar, do mesmo jeito que os guias precisam ser validados por profissionais de saúde. A voz do botão Ouvir também muda de idioma, e o app avisa quando o alerta oficial vier só em português.


## 💭 Bastidores: como foi criar o Ponto Seguro

### Como cheguei na ideia

Quando li que o tema do hackathon era Saúde Pública, a primeira imagem que me veio foi a das enchentes do Rio Grande do Sul em 2024: as mortes, as pessoas desalojadas e, semanas depois, os casos de leptospirose. Comecei pesquisando aplicativos de alerta e percebi que alerta já existe: o INMET publica os avisos, a Defesa Civil manda SMS pelo 40199, e mesmo assim muita gente é pega desprevenida. Os desastres climáticos voltam quase sempre na mesma época do ano, e quase ninguém usa esse tempo para se preparar.

Daí saiu a frase que guiou todo o projeto: **o que falta não é alerta, é preparo**. Em vez de mais um app que avisa quando o perigo chega, eu quis fazer um que ajude a família a se preparar antes, em linguagem simples, para quem mais sofre nessas horas: pessoas idosas, crianças e quem tem pouca leitura ou pouco acesso à internet.

### As decisões que vieram primeiro

- **Sem cadastro e sem senha.** Toda tela de login é uma pessoa a menos usando o app. O plano fica no próprio aparelho.
- **Funcionar sem internet.** Na enchente, a luz e o sinal caem primeiro. Por isso o app é um PWA que guarda tudo no aparelho depois do primeiro acesso.
- **3 perguntas numa tela só.** Onde mora, quem mora na casa e se a casa fica em área de risco. Com isso o app monta os passos, a mochila e os guias certos para aquela família.
- **Frases curtas e o botão Ouvir.** Escrevi e reescrevi os guias até cada frase caber numa leitura rápida, e coloquei leitura em voz alta nas telas mais importantes.

### O caminho e as dificuldades

- **Juntar dados oficiais sem confundir a pessoa.** Integrar os alertas do INMET foi um dos pontos mais trabalhosos: a lista vem do Brasil inteiro e precisa ser filtrada no aparelho pela cidade. Além disso, os avisos que o próprio app calcula pela previsão do tempo não podiam parecer oficiais, então cada um diz "Previsão do app · não é alerta oficial" e some quando o INMET já tem um alerta do mesmo tipo.
- **Privacidade de verdade, não só no discurso.** Percebi que buscar a previsão do tempo pela posição exata da casa entregaria o endereço da pessoa a um serviço de fora. Passei a arredondar a posição para cerca de 1 km antes de qualquer consulta.
- **A Defesa Civil é diferente em cada estado.** Conferi um por um os portais estaduais e cheguei a 25 das 27 unidades da federação com link oficial. Quem mora em SP vai para o SP Sempre Alerta; quem mora num estado sem portal vai para a Defesa Civil Nacional.
- **Celular de verdade é apertado.** A previsão da semana vazava para fora da tela no celular e no tablet, e o topo não cabia com o nome do app. Ajustei tudo para telas pequenas primeiro, com áreas de toque de pelo menos 44 px.
- **Publicar numa hospedagem comum.** Escolhi a HostGator para mostrar que o app roda sem servidor especial. Isso exigiu acertar no `.htaccess` a política de segurança (CSP), o HTTPS e o cache, para o service worker sempre receber a versão nova. No caminho também descobri que, no iPhone, o app instalado guarda os dados separado do Safari, e deixei isso explicado no próprio app.
- **A identidade visual mudou algumas vezes.** Troquei a paleta, o logo e as ilustrações até chegar num visual calmo, que combina com a frase "Calma, nós temos um plano", e na Capi, a capivara de capa de chuva que aparece onde tem uma dica útil.

### Ideias que surgiram no meio do caminho

- **Estou fora de casa:** percebi que o plano cobria a casa, mas a chuva forte muitas vezes pega a pessoa na rua, no carro ou no ônibus. Daí vieram as 16 combinações de lugar e situação e o botão que usa o GPS, que funciona sem internet, para ditar a posição ao 193.
- **Ajustes de leitura:** texto maior, alto contraste e menos animação, a um toque, para pessoas com baixa visão e pessoas idosas.
- **Modo Agente de Saúde e Quando procurar a UBS:** perto do fim, olhando o projeto pela lente do SUS, percebi que o elo com a atenção primária podia ficar mais claro. O agente comunitário de saúde já visita as casas que mais precisam de preparo, então o app ganhou um modo para ele montar a ficha da família na visita e passar o plano por QR Code. A tela Quando procurar a UBS fecha o ciclo depois do desastre: diz quais sinais pedem o posto de saúde e quais pedem UPA ou 192.
- **Provar que a demo não quebra:** no último dia, coloquei o roteiro da demonstração para rodar sozinho a cada push, inclusive com a internet desligada, e medi o app com o Lighthouse. A primeira medição mostrou um problema de contraste no rodapé e um arquivo de código grande demais, e os dois foram corrigidos.

### O que eu aprendi

Aprendi que, num app de emergência, **cada palavra e cada toque a mais pesam**, e que o simples também funciona. Criar uma solução direta, que realmente funciona e atende a pessoa em diferentes cenários do dia a dia, vale muito mais do que cair em *overengineering* e entregar uma experiência confusa ou pouco acolhedora.

Sair um pouco da caixinha também significou saber o que deixar de fora de propósito: desde funcionalidades que só trariam ruído até o que poderia atrapalhar ou fazer mal se saísse errado, como traduzir orientações de saúde sem revisão de falantes nativos, ou colocar um chatbot com IA que falharia com a pessoa offline e dependeria de limite de tokens, mesmo existindo cotas gratuitas.

Aprendi a colocar a privacidade do usuário em primeiro lugar. Por mais que o projeto tenha uma estrutura próxima de um *dashboard*, optei por fugir daquele modelo em que a pessoa precisa criar conta e ficar cadastrando dados o tempo todo sem ter controle real sobre eles. Também gostei muito de colocar em prática o que estudei de acessibilidade: o cuidado com as cores, o layout adaptado para computador e celular, as opções de personalização de texto, os ícones e as microanimações para tornar a leitura e o uso do app mais leves e claros.

Nesse processo, usei IA como apoio para acelerar o desenvolvimento, mas não como norte do projeto. As escolhas de produto, cuidado e usabilidade continuaram comigo. Esse ganho de velocidade abriu espaço para investir no que realmente faz diferença na ponta, como implementar acessibilidade e PWA offline com qualidade: se faltar Wi-Fi ou sinal de celular durante uma emergência, o app não vai atualizar o clima em tempo real, mas a pessoa ainda consegue lidar com a situação e se proteger.

O Ponto Seguro ainda tem muito caminho pela frente: testar com mais pessoas da comunidade, ouvir agentes de saúde e a Defesa Civil e integrar dados oficiais de áreas de risco. Mas ele já cumpre a promessa que me fez começar: **diga onde você mora e quantas pessoas moram com você, e o app diz o que preparar.**

## 👥 Autoria

- **Larissa Cristina Benedito** — [@mewmewdevart](https://github.com/mewmewdevart) · [mewmewdevart.com/links](https://mewmewdevart.com/links)

<div align="center">
  <img width="64" height="64" alt="Logotipo do Ponto Seguro" src="ponto-seguro-frontend/public/logo.svg" />
  <br>
  Projeto autoral feito com muito amor para o 1º Hackathon Tech Girls &lt;3
</div>

## 🔗 Referências e Publicação

- **App publicado:** [mewmewdevart.online](https://mewmewdevart.online/)
- **Código-fonte:** [github.com/mewmewdevart/TechGirlsHackathon2026](https://github.com/mewmewdevart/TechGirlsHackathon2026)
- **IA usada no desenvolvimento:** Claude, da Anthropic, como apoio; as decisões de produto são minhas.
- **Fontes dos números:**
  1. OPAS/OMS. [Flooding in Brazil – 2024](https://www.paho.org/en/health-emergencies/flooding-brazil-2024): mortes, feridos e desalojados no RS até 10/06/2024.
  2. Secretaria da Saúde do RS. [Lacen já analisou quase 1,7 mil casos suspeitos de leptospirose](https://saude.rs.gov.br/lacen-ja-analisou-quase-1-7-mil-casos-suspeitos-de-leptospirose): casos e mortes de 2/5 a 6/6/2024.
  3. Governo do RS. [Confirmado segundo óbito por leptospirose relacionado às enchentes](https://estado.rs.gov.br/confirmado-segundo-obito-por-leptospirose-relacionado-as-enchentes): casos e mortes de 2023, para comparação.
  4. PNUD. [Brasil registrou 120 mil mortes associadas a ondas de calor em 20 anos](https://www.undp.org/pt/brazil/news/brasil-registrou-120-mil-mortes-associadas-ondas-de-calor-em-20-anos): estudo da Fiocruz e da UFBA, 2000 a 2019.
  5. IBGE. [Em 2010, Brasil tinha 8,3 milhões de pessoas morando em áreas com risco de desastres naturais](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/21565-em-2010-brasil-tinha-8-3-milhoes-de-pessoas-morando-em-areas-com-risco-de-desastres-naturais): estudo IBGE e Cemaden com o Censo de 2010.
- **Orientações oficiais:** [SP Sempre Alerta](https://www.spsemprealerta.sp.gov.br/) (Defesa Civil de SP), Defesa Civil Nacional, Ministério da Saúde e a [lista oficial de Defesas Civis estaduais](https://www.mg.gov.br/defesacivil/pagina/defesas-civis-estaduais).
- **Dados ao vivo:** INMET, Open-Meteo, ViaCEP e BrasilAPI.

Os números do RS são de boletins de 2024 e podem ter sido revisados depois.
