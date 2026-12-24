# Arquitetura do Sistema — Diogo Silas

Este documento descreve a arquitetura de software, a organização de pastas, as camadas de responsabilidade, o catálogo, o sistema de XP/patentes, a persistência local e as diretrizes responsivas da plataforma **Diogo Silas**.

## Estrutura de Pastas

```text
/
├── README.md                             # Guia de apresentação e referência geral
├── docs/
│   └── ARQUITETURA.md                    # Documentação oficial da arquitetura
├── public/
│   └── assets/aistudio/                  # Monograma, emblemas e avatares públicos
├── index.html                            # Documento HTML raiz, metadados e Google Fonts
├── package.json                          # Dependências e scripts (dev, build, preview, lint, clean)
├── tsconfig.json                         # Configuração TypeScript
├── vite.config.ts                        # Vite 8 + Tailwind v4 + plugin copy-unbundled-src-assets
└── src/
    ├── assets/images/                    # 8 capas 3:4 e 4 banners horizontais panorâmicos locais
    ├── config/                           # Configuração estática pura (sem efeitos colaterais)
    │   ├── assets.ts                     # Mapeamento centralizado de imagens
    │   ├── constants.ts                  # Chaves localStorage, limites e textos da UI
    │   ├── ranks.ts                      # XP_RULES, DEFAULT_MAX_BASE_XP, 17 patentes e coorte base
    │   ├── theme.ts                      # Tokens visuais e opções de paleta
    │   └── index.ts
    ├── types/                            # Contratos TypeScript
    │   ├── course.types.ts               # Course, Module, Lesson, UserProfile, NotificationItem, etc.
    │   └── index.ts
    ├── services/                         # Infraestrutura e persistência local
    │   ├── storage.ts                    # Leitura, escrita e remoção tipada e segura no localStorage
    │   ├── streakService.ts              # Controle de sequência diária de acesso
    │   └── index.ts
    ├── utils/                            # Funções puras de domínio
    │   ├── courseHelpers.ts              # Progresso, média de avaliação, filtros e busca sem acentos
    │   ├── rankHelpers.ts                # Parse de duração, cálculo de XP, patentes e resumo do usuário
    │   ├── userHelpers.ts                # Iniciais e formatação de @handle do perfil
    │   └── index.ts
    ├── data/                             # Catálogo de cursos, seções e banners
    │   ├── catalog/
    │   │   ├── empreendedorismo.ts
    │   │   ├── obsidian.ts
    │   │   ├── aeroespacial.ts
    │   │   ├── relacoesInternacionais.ts
    │   │   ├── audiovisualIa.ts
    │   │   ├── inteligenciaArtificial.ts
    │   │   ├── astropolitica.ts
    │   │   ├── arquiteturaCad.ts
    │   │   ├── heroSlides.ts             # 8 slides (4 banners panorâmicos + 4 capas reutilizadas)
    │   │   ├── sections.ts               # Metadados das 8 seções temáticas
    │   │   ├── helpers.ts                # Normalização de URLs embed do YouTube
    │   │   └── index.ts                  # Exporta CATALOG_COURSES, COURSE_SECTIONS e HERO_SLIDES
    │   └── index.ts                      # Reexporta INITIAL_COURSES, COURSE_SECTIONS e HERO_SLIDES
    ├── hooks/                            # Gerenciamento de estado da aplicação
    │   ├── useCourses.ts                 # Catálogo, groupedSections, curso/aula ativa e busca
    │   ├── useProfile.ts                 # Perfil do usuário e preferências de tema (titleColor/courseColor)
    │   ├── useNotifications.ts           # Central de notificações (limite de 25) e contagem não lida
    │   ├── useVideoProgress.ts           # Conclusão de aulas/módulos, avanço, comentários e avaliações
    │   └── index.ts
    ├── components/
    │   ├── layout/                       # Estrutura global e seções editoriais
    │   │   ├── Navbar.tsx                # Cabeçalho responsivo com menu mobile em tela cheia
    │   │   ├── LogoBanner.tsx            # Banner rotativo de 8 slides (intervalo de 4s)
    │   │   ├── AboutSection.tsx          # Introdução à plataforma + orientações de navegação
    │   │   ├── Footer.tsx                # Rodapé com navegação em 2 colunas e redes sociais
    │   │   └── index.ts
    │   ├── navigation/                   # Painéis suspensos do cabeçalho
    │   │   ├── NotificationsList.tsx     # Lista de notificações recentes
    │   │   ├── SearchResultsList.tsx     # Resultados instantâneos com destaque dos termos
    │   │   └── index.ts
    │   ├── course/                       # Grade e cartões do catálogo
    │   │   ├── AmanoVectorCover.tsx      # Capas vetoriais Amano para Audiovisual IA e Arquitetura CAD
    │   │   ├── CourseCard.tsx            # Cartão 3:4 com nota, aulas, horas/minutos e borda 3px
    │   │   ├── CourseCarousel.tsx        # Grade responsiva com espaçamento uniforme
    │   │   └── index.ts
    │   ├── ranking/                      # Componentes de XP e patentes
    │   │   ├── RankProgressPanel.tsx     # Painel de patente atual e duas barras de XP
    │   │   └── index.ts
    │   ├── profile/                      # Perfil estilo rede social
    │   │   ├── ProfileHeader.tsx         # Capa, avatar sobreposto, @handle, bio e estatísticas
    │   │   ├── ProfileOverviewTab.tsx    # Progresso geral e lista clicável dos 8 cursos
    │   │   ├── ProfileRanksTab.tsx       # Trilha completa das 17 patentes
    │   │   ├── ProfileEditForm.tsx       # Edição de foto (até 2 MB) e dados cadastrais
    │   │   └── index.ts
    │   ├── shared/                       # Elementos visuais reutilizáveis
    │   │   ├── BrandEmblem.tsx
    │   │   ├── UserAvatar.tsx
    │   │   ├── PageLoader.tsx
    │   │   └── index.ts
    │   └── video/                        # Sala de aula e reprodução de vídeos
    │       ├── VideoFrame.tsx            # Iframe responsivo 16:9 do YouTube
    │       ├── VideoHeader.tsx           # Título da aula, canal, duração, idioma e botão concluir
    │       ├── CourseDescription.tsx     # Descrição da aula ativa (ou do curso)
    │       ├── LessonNavigation.tsx      # Botões Aula anterior / Próxima aula
    │       ├── ProgressBar.tsx           # Barra dourada de progresso e Recolher/Abrir todos
    │       ├── ModuleAccordion.tsx       # Módulos expansíveis com linha do tempo vertical
    │       ├── LessonSidebar.tsx         # Coluna lateral fixa com botão único de avanço
    │       ├── RatingSection.tsx         # Estrelas (1–5), média e lista de avaliações
    │       ├── CommentSection.tsx        # Comentários e respostas aninhadas
    │       ├── VideoPlayerView.tsx       # Composição da sala de aula
    │       └── index.ts
    ├── pages/                            # Orquestração das telas principais
    │   ├── HomePage.tsx                  # Banner rotativo, grade de Cursos e Sobre
    │   ├── CoursePage.tsx                # Página de aula com player e módulos (lazy)
    │   ├── RankingPage.tsx               # Tabela de classificação e XP (lazy)
    │   ├── ProfilePage.tsx               # Perfil com abas (Visão Geral, Patentes, Editar Dados) (lazy)
    │   └── index.ts
    ├── App.tsx                           # Estado global de navegação, scroll e lazy loading
    ├── index.css                         # Tailwind v4, tipografia, animação marquee e scrollbars
    └── main.tsx                          # Ponto de entrada React
```

## Diretrizes Arquiteturais

- **Separação de responsabilidades**:
  - `config/` armazena apenas constantes e definições estáticas (sem `localStorage` nem cálculos de negócio).
  - `services/` centraliza leitura, escrita e remoção no navegador (`storage.ts` e `streakService.ts`), com tratamento uniforme de falhas.
  - `utils/` concentra regras puras e testáveis (progresso, média de avaliação, busca sem acentos multi-termo, cálculo de XP/patentes e formatação de `@handle`).
  - `components/` é organizado por domínio funcional (`layout`, `navigation`, `course`, `ranking`, `profile`, `shared`, `video`).
- **Carregamento e navegação (`App.tsx`)**:
  - `HomePage` carrega de forma imediata; `CoursePage`, `RankingPage` e `ProfilePage` usam `React.lazy` com `Suspense` e `PageLoader`.
  - Ao sair de um curso pelo atalho **Cursos** ou ao finalizar o último curso da lista, a página inicial rola diretamente até o cartão do curso visitado e aplica destaque visual temporário (`highlightedCourseId`, por `2200ms`).
- **Cabeçalho responsivo (`Navbar.tsx`)**:
  - Exibe os 5 links (**Início**, **Sobre**, **Cursos**, **Ranking**, **Meu Perfil**), notificações, pesquisa e avatar.
  - Quando `clientWidth < 1120px`, a caixa de busca recolhe para um ícone de lupa expansível; quando `window.innerWidth < 960px`, alterna para menu hambúrguer em tela cheia.
- **Banner inicial (`LogoBanner.tsx`)**:
  - Rotação automática a cada `5000ms` entre os 9 slides definidos em `HERO_SLIDES`: o **primeiro slide** (`kind: 'profile-overview'`) renderiza uma cópia ao vivo da visão geral de **Meu Perfil** (cabeçalho + estatísticas + barras de XP), seguida pelos 8 cursos no padrão Yoshitaka Amano.
- **Cartões de curso em proporção 3:4 (`CourseCard.tsx` e `CourseCarousel.tsx`)**:
  - Cada cartão exibe capa `aspect-[3/4]` no padrão Yoshitaka Amano (`amano_*.jpg` + `AmanoVectorCover.tsx` para Audiovisual IA e Arquitetura CAD), título, **nota numérica** (com estrela dourada), **total de aulas** e **duração em horas e minutos** (além de barra de progresso dourada quando há aulas concluídas).
  - Bordas angulares de `3px` (`rounded-[3px]`) aplicadas de forma consistente em cartões, painéis, banner, botões, campos, avatares e barras de rolagem (`2px` em trilhas de progresso e nós finos).
  - Largura mínima de `148px` em celulares e entre `200px` e `280px` em telas maiores, preservando a proporção 3:4 sem encolhimento excessivo nem distorção.
  - A grade aplica espaçamento uniforme (`gap-5 sm:gap-6`) e exibe diretamente os 8 cursos de `INITIAL_COURSES` (embora `useCourses` também disponibilize `groupedSections` baseado em `COURSE_SECTIONS`).
- **Sala de aula (`components/video/`)**:
  - `LessonSidebar` inicia todos os módulos abertos por padrão, oferece controle **Recolher todos / Abrir todos**, permite concluir aulas individuais ou módulos inteiros e apresenta um botão único de avanço na base (**Concluir e próxima aula**, **Concluir curso e avançar** para o próximo curso de `courses` ou **Concluir curso e voltar**).
  - `LessonNavigation` fornece navegação direta entre **Aula anterior** e **Próxima aula** abaixo da descrição.
  - `RatingSection` e `CommentSection` exibem a patente atual do autor e atualizam imediatamente a média e o XP.
- **Rodapé (`Footer.tsx`)**:
  - Navegação dividida em duas colunas lado a lado: **Início / Sobre / Cursos** e **Ranking / Meu Perfil**, acompanhada de 6 links sociais (`SOCIAL_LINKS`) e assinatura `@diogossilas`.
- **Sobre a Plataforma (`AboutSection.tsx`)**:
  - Apresenta introdução editorial e orientações simples de navegação em texto corrido e lista com marcadores dourados, sem cartões numerados. O título aplica `themePrefs.titleColor` (`useProfile` também expõe `setTitleColor` e `setCourseColor`).
- **Perfil estilo rede social (`components/profile/`)**:
  - Cabeçalho com imagem de capa (`ASSETS.heroSlides.astropolitica`), avatar circular sobreposto com atalho para troca de foto, nome, `@handle`, patente/nível, localidade, bio (limite `maxBioLength = 240`) e estatísticas em linha.
  - Navegação por abas entre **Visão Geral**, **Patentes** e **Editar Dados** (upload PNG/JPG/WebP até 2 MB salvo em base64).
- **Sistema de XP e Patentes (`config/ranks.ts` e `utils/rankHelpers.ts`)**:
  - `XP_RULES`: `+100 XP` por aula concluída, `+500 XP` por curso completo e `+20 XP` por comentário ou resposta publicada (bônus).
  - `maxBaseXp` dinâmico: `totalLessons * 100 + totalCourses * 500` (**21.800 XP** no catálogo atual; `DEFAULT_MAX_BASE_XP = 16000` é o valor padrão de `buildMilitaryRanks`).
  - 17 patentes escalonadas exponencialmente (`Math.pow(idx / 16, 1.45)`) de **Recruta** (nível 1) a **Marechal** (nível 17), com equivalências de Exército, Marinha e Força Aérea.
  - O ranking combina o usuário atual com os 9 membros base de `TOP_RANKING_COHORT`, ordenados por XP total.
  - **Observação de notificação**: ao finalizar um módulo intermediário, `App.tsx` registra uma notificação de conquista (texto informativo de `+150 XP`); o cálculo efetivo de pontuação no Ranking e no Perfil considera exclusivamente os valores de `XP_RULES` (`+100` aula, `+500` curso, `+20` comentário/resposta).
- **Build e assets estáticos (`vite.config.ts`)**:
  - O plugin `copy-unbundled-src-assets` copia `src/assets` para `dist/src/assets` durante o `vite build`, garantindo que URLs absolutas `/src/assets/images/...` definidas em `src/config/assets.ts` continuem resolvendo em produção.
- **Fontes e estilos (`index.html` e `src/index.css`)**:
  - Tailwind CSS v4 via `@tailwindcss/vite`, fontes **Libre Caslon Text** (display) e **Plus Jakarta Sans** (body), paleta definida em `@theme` e respeito a `prefers-reduced-motion`.

## Integridade do Catálogo (8 cursos · 25 módulos · 178 aulas únicas)

Cada vídeo do YouTube aparece uma única vez em todo o catálogo, sem repetições dentro ou entre cursos. A abertura de Engenharia Aeroespacial segue a ordem definida (`1.1` = `OTttxLeOdYA`, `1.2` = `9AVujlNBFbs`).

| Arquivo (`src/data/catalog/`) | ID do Curso | Módulos | Aulas | Duração | Idioma |
| :--- | :--- | :-: | :-: | :-: | :-: |
| `empreendedorismo.ts` | `empreendedorismo-marketing-gestao-empresas` | 2 | 15 | 12h 10m | PT-BR / EN |
| `obsidian.ts` | `obsidian-basico-ao-terminal-ia` | 2 | 14 | 8h 55m | EN |
| `aeroespacial.ts` | `engenharia-aeroespacial-propulsao` | 6 | 48 | 29h 15m | PT-BR / EN |
| `relacoesInternacionais.ts` | `relacoes-internacionais-geopolitica-politica` | 5 | 34 | 36h 45m | PT-BR / EN |
| `audiovisualIa.ts` | `audiovisual-voz-musica-ia` | 2 | 16 | 4h 10m | PT-BR / EN |
| `inteligenciaArtificial.ts` | `inteligencia-artificial-modelos-agentes` | 2 | 20 | 19h 55m | EN |
| `astropolitica.ts` | `astropolitics-space-futurism` | 4 | 26 | 17h 50m | EN |
| `arquiteturaCad.ts` | `arquitetura-desenho-tecnico-modelagem-3d` | 2 | 5 | 7h 40m | EN |

## Chaves de Persistência (`localStorage`)

| Chave | Conteúdo |
| :--- | :--- |
| `ds_courses_v8` | Cursos (8 trilhas), aulas concluídas, avaliações e comentários |
| `ds_profile_v4` | Nome, e-mail, localidade, bio e foto em base64 |
| `ds_theme_v4` | Preferências visuais de cor (`titleColor` e `courseColor`) |
| `ds_notifications_v4` | Notificações lidas e não lidas (máximo de 25 registros) |
| `ds_login_streak_v1` | Registro diário da sequência de acessos consecutivos |

## Como Adicionar ou Editar Cursos

1. Crie ou edite o arquivo do curso em `src/data/catalog/`, normalizando os links de vídeo com `toYouTubeEmbedUrl` (`src/data/catalog/helpers.ts`).
2. Se houver nova capa ou banner, salve o arquivo em `src/assets/images/` e registre o caminho em `src/config/assets.ts`.
3. Registre o curso em `src/data/catalog/index.ts` dentro de `CATALOG_COURSES`.
4. Atualize `src/data/catalog/sections.ts` e `src/data/catalog/heroSlides.ts` se o curso precisar de metadados de seção ou slide no banner principal.
5. Se alterar a estrutura inicial de aulas/módulos de cursos já salvos no navegador, incremente `APP_CONFIG.storageKey` em `src/config/constants.ts`.
