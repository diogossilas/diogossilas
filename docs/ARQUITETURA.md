# Arquitetura do Sistema — Diogo Silas

Este documento descreve a arquitetura de software, a organização de pastas, as camadas de responsabilidade, o reprodutor persistente, o catálogo, o sistema de XP/patentes, a persistência local e as diretrizes responsivas da plataforma **Diogo Silas**.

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
    ├── assets/images/                    # 7 capas pintadas Amano (3:4), capas legadas e 4 banners panorâmicos
    ├── config/                           # Configuração estática pura (sem efeitos colaterais)
    │   ├── assets.ts                     # Mapeamento centralizado de imagens
    │   ├── constants.ts                  # Chaves localStorage, limites e textos da UI
    │   ├── ranks.ts                      # XP_RULES, DEFAULT_MAX_BASE_XP, 17 patentes e 99 membros base
    │   ├── theme.ts                      # Tokens visuais e opções de paleta
    │   └── index.ts
    ├── context/                          # Estado global compartilhado entre páginas
    │   ├── VideoPlayerContext.tsx        # Controle de reprodução persistente, modo flutuante e fechamento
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
    │   │   ├── aeroespacial.ts           # Inclui Módulo 6 (Isaac Arthur e Professor HOC)
    │   │   ├── relacoesInternacionais.ts
    │   │   ├── audiovisualIa.ts
    │   │   ├── inteligenciaArtificial.ts
    │   │   ├── astropolitica.ts
    │   │   ├── arquiteturaCad.ts
    │   │   ├── tickleYourBrain.ts        # Curadoria pessoal (AMV & OSTs, Música, Documentários)
    │   │   ├── heroSlides.ts             # 10 slides (prévia de perfil + 9 cursos)
    │   │   ├── sections.ts               # Metadados das seções temáticas
    │   │   ├── helpers.ts                # Normalização de URLs embed do YouTube
    │   │   └── index.ts                  # Exporta CATALOG_COURSES, COURSE_SECTIONS e HERO_SLIDES
    │   └── index.ts                      # Reexporta INITIAL_COURSES, COURSE_SECTIONS e HERO_SLIDES
    ├── hooks/                            # Gerenciamento de estado da aplicação
    │   ├── useCourses.ts                 # Catálogo mesclado com INITIAL_COURSES, busca e aula ativa
    │   ├── useProfile.ts                 # Perfil do usuário e preferências de tema (titleColor/courseColor)
    │   ├── useNotifications.ts           # Central de notificações (limite de 25) e contagem não lida
    │   ├── useVideoProgress.ts           # Conclusão de aulas/módulos, avanço, comentários e avaliações
    │   └── index.ts
    ├── components/
    │   ├── layout/                       # Estrutura global e seções editoriais
    │   │   ├── Navbar.tsx                # Cabeçalho responsivo (Início, Cursos, Sobre, Ranking, Perfil)
    │   │   ├── LogoBanner.tsx            # Banner rotativo de 10 slides (intervalo de 4s)
    │   │   ├── AboutSection.tsx          # Sobre a Plataforma + Orientações (parágrafos sem recuo inicial)
    │   │   ├── Footer.tsx                # Rodapé em 2 colunas com 8 redes sociais (inclui TikTok e GitHub)
    │   │   └── index.ts
    │   ├── navigation/                   # Painéis suspensos do cabeçalho
    │   │   ├── NotificationsList.tsx     # Lista de notificações recentes
    │   │   ├── SearchResultsList.tsx     # Resultados instantâneos com destaque dos termos
    │   │   └── index.ts
    │   ├── course/                       # Grade e cartões do catálogo
    │   │   ├── AmanoVectorCover.tsx      # Capas vetoriais Amano para Áudio/Música IA e Arquitetura 3D
    │   │   ├── CourseCard.tsx            # Cartão 3:4 com nota, aulas, horas/minutos e borda 3px
    │   │   ├── CourseCarousel.tsx        # Grade responsiva com espaçamento uniforme
    │   │   └── index.ts
    │   ├── ranking/                      # Componentes de XP e patentes
    │   │   ├── RankProgressPanel.tsx     # Painel de patente atual e duas barras de XP
    │   │   └── index.ts
    │   ├── profile/                      # Perfil estilo rede social
    │   │   ├── ProfileHeader.tsx         # Capa, avatar sobreposto, @diogossilas, bio e estatísticas
    │   │   ├── ProfileOverviewTab.tsx    # Resumo de estudos e lista clicável dos 9 cursos
    │   │   ├── ProfileRanksTab.tsx       # Trilha completa das 17 patentes
    │   │   ├── ProfileEditForm.tsx       # Edição de foto (até 2 MB) e dados cadastrais
    │   │   └── index.ts
    │   ├── shared/                       # Elementos visuais reutilizáveis
    │   │   ├── BrandEmblem.tsx           # Monograma celestial DS
    │   │   ├── UserAvatar.tsx            # Avatar circular reutilizado em toda a UI
    │   │   ├── PageLoader.tsx            # Carregador em tela cheia com anel dourado e texto branco normal
    │   │   └── index.ts
    │   └── video/                        # Sala de aula e reprodução persistente
    │       ├── PersistentVideoHost.tsx   # Iframe único do YouTube (modo acoplado 100% ou flutuante arrastável)
    │       ├── VideoFrame.tsx            # Slot 16:9 acoplado ao PersistentVideoHost
    │       ├── VideoHeader.tsx           # Título da aula, canal, duração, idioma e botão concluir
    │       ├── CourseDescription.tsx     # Descrição direta da aula ativa
    │       ├── LessonNavigation.tsx      # Botões Aula anterior / Próxima aula
    │       ├── ProgressBar.tsx           # Barra dourada de progresso e Recolher/Abrir todos
    │       ├── ModuleAccordion.tsx       # Módulos expansíveis com nós circulares de conclusão
    │       ├── LessonSidebar.tsx         # Coluna lateral fixa com botão único de avanço
    │       ├── RatingSection.tsx         # Avaliação do curso (exibida apenas na última aula do último módulo)
    │       ├── CommentSection.tsx        # Comentários e respostas aninhadas
    │       ├── VideoPlayerView.tsx       # Composição da sala de aula
    │       └── index.ts
    ├── pages/                            # Orquestração das telas principais
    │   ├── HomePage.tsx                  # Banner rotativo, grade de Cursos e Sobre
    │   ├── CoursePage.tsx                # Página de aula com player e módulos (lazy)
    │   ├── RankingPage.tsx               # Top 10 e Posições 11 a 100 (lazy)
    │   ├── ProfilePage.tsx               # Perfil com abas (Visão Geral, Patentes, Editar Dados) (lazy)
    │   └── index.ts
    ├── App.tsx                           # Estado global de navegação, scroll, lazy loading e player host
    ├── index.css                         # Tailwind v4, tipografia, animações e scrollbars
    └── main.tsx                          # Ponto de entrada React
```

## Diretrizes Arquiteturais

- **Separação de responsabilidades**:
  - `config/` armazena apenas constantes e definições estáticas (sem `localStorage` nem cálculos de negócio).
  - `context/` centraliza o estado do reprodutor de vídeo persistente entre rotas de tela (`VideoPlayerContext.tsx`).
  - `services/` centraliza leitura, escrita e remoção no navegador (`storage.ts` e `streakService.ts`), com tratamento uniforme de falhas.
  - `utils/` concentra regras puras e testáveis (progresso, média de avaliação, busca sem acentos multi-termo, cálculo de XP/patentes e formatação de `@handle`).
  - `components/` é organizado por domínio funcional (`layout`, `navigation`, `course`, `ranking`, `profile`, `shared`, `video`).
- **Carregamento e navegação (`App.tsx` e `PageLoader.tsx`)**:
  - `HomePage` carrega de forma imediata; `CoursePage`, `RankingPage` e `ProfilePage` usam `React.lazy` com `Suspense` e `PageLoader`.
  - `PageLoader` exibe o monograma **DS** ampliado em um anel dourado giratório, seguido pelo rótulo **Carregando página** em fonte normal branca (`font-normal text-[#f4f4f1]`) e três reticências animadas em branco (`bg-[#f4f4f1]`).
  - Ao sair de um curso pelo atalho **Cursos** ou ao finalizar o último curso da lista, a página inicial rola diretamente até o cartão do curso visitado e aplica destaque visual temporário (`highlightedCourseId`, por `2200ms`).
- **Cabeçalho responsivo (`Navbar.tsx`)**:
  - Exibe os 5 links na ordem **Início**, **Cursos**, **Sobre**, **Ranking**, **Perfil**, além de notificações, pesquisa e avatar circular.
  - Quando `clientWidth < 1120px`, a caixa de busca recolhe para um ícone de lupa expansível; quando `window.innerWidth < 960px`, alterna para menu hambúrguer em tela cheia.
- **Banner inicial (`LogoBanner.tsx`)**:
  - Rotação automática a cada `4000ms` (`SLIDE_INTERVAL_MS = 4000`) entre os **10 slides** de `HERO_SLIDES`: o primeiro (`kind: 'profile-overview'`) renderiza uma visão geral clicável de **Meu Perfil** sem exibir patente de 1 a 17 nem o resumo de estudos (restrito à página de Perfil), seguida pelos **9 cursos** no padrão Yoshitaka Amano.
- **Cartões de curso em proporção 3:4 (`CourseCard.tsx` e `CourseCarousel.tsx`)**:
  - Cada cartão exibe capa `aspect-[3/4]` no padrão Yoshitaka Amano (`amano_*.jpg` + `AmanoVectorCover.tsx` para Áudio/Música IA e Arquitetura 3D), título objetivo, **nota numérica** (com estrela dourada), **total de aulas** e **duração em horas e minutos**, além de barra de progresso dourada quando há aulas concluídas.
  - Bordas angulares de `3px` (`rounded-[3px]`) aplicadas de forma consistente em cartões, painéis, banner, botões e campos.
  - Grade responsiva com espaçamento uniforme (`gap-5 sm:gap-6`) exibindo os 9 cursos de `INITIAL_COURSES`.
- **Reprodutor persistente e mini-player flutuante (`VideoPlayerContext.tsx` e `PersistentVideoHost.tsx`)**:
  - Um único `<iframe>` do YouTube é mantido na raiz da aplicação para evitar recarregamentos e preservar o áudio/vídeo ao navegar entre páginas.
  - **Modo acoplado**: quando o usuário está em `CoursePage`, o reprodutor posiciona-se sobre o contêiner de `VideoFrame` usando `flex flex-col`, `min-h-0 h-full` e `iframe` com `absolute inset-0 w-full h-full`, garantindo preenchimento integral de 100% da área de vídeo (sem barras laterais indevidas nem colapso de altura).
  - **Modo flutuante**: se o vídeo estiver em reprodução e o usuário navegar para **Início**, **Sobre**, **Ranking** ou **Perfil**, o player recolhe para o canto inferior direito e aceita arraste livre com o mouse dentro da viewport.
  - **Fechamento automático**: abrir outro curso ou selecionar outra aula do módulo encerra a sessão flutuante anterior e carrega a nova aula no espaço padrão.
  - **Parâmetros de incorporação (`toYouTubeEmbedUrl`)**: `rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1` para reduzir distrações nativas do YouTube e permitir leitura de eventos de estado de reprodução via API JS.
- **Sala de aula (`components/video/`)**:
  - `LessonSidebar` inicia todos os módulos abertos por padrão, oferece controle **Recolher todos / Abrir todos**, exibe nós de conclusão circulares (`rounded-full`) em todas as aulas e traz um botão único de avanço na base.
  - `LessonNavigation` fornece navegação direta entre **Aula anterior** e **Próxima aula**.
  - `RatingSection` é exibida apenas na última aula do último módulo de cada curso (`!hasNextLesson`).
  - `CommentSection` exibe o título **Comentários**, avatar circular e patente atual ao lado de cada autor.
- **Sobre a Plataforma (`AboutSection.tsx`)**:
  - Contêiner centralizado (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10`) alinhado à seção de cursos.
  - Parágrafos sem recuo inicial (alinhados diretamente à margem esquerda), seguidos por lista de quatro etapas de navegação com marcadores dourados.
- **Rodapé (`Footer.tsx`)**:
  - Navegação em duas colunas lado a lado, acompanhada de **8 links sociais** (`SOCIAL_LINKS`: Facebook, Instagram, X, LinkedIn, Threads, YouTube, TikTok e GitHub) e assinatura `@diogossilas`.
- **Perfil (`components/profile/`)**:
  - Cabeçalho com imagem de capa, avatar circular sobreposto com atalho para troca de foto, nome, `@diogossilas`, e-mail `contato.diogosilas@gmail.com`, patente/nível, localidade, bio (até `240` caracteres) e estatísticas.
  - Abas **Visão Geral**, **Patentes** e **Editar Dados** (upload PNG/JPG/WebP até 2 MB em base64).
- **Sistema de XP, Patentes e Ranking (`config/ranks.ts`, `utils/rankHelpers.ts` e `RankingPage.tsx`)**:
  - `XP_RULES`: `+100 XP` por aula concluída, `+500 XP` por curso completo e `+20 XP` por comentário ou resposta publicada.
  - `maxBaseXp` dinâmico: `totalLessons * 100 + totalCourses * 500` (**24.800 XP** no catálogo atual; `DEFAULT_MAX_BASE_XP = 16000` atua como valor padrão de `buildMilitaryRanks`).
  - 17 patentes escalonadas exponencialmente (`Math.pow(idx / 16, 1.45)`) de **Recruta** (nível 1) a **Marechal** (nível 17).
  - `TOP_RANKING_COHORT` contém **99 participantes** únicos; somados ao usuário atual, formam **100 colocados** exibidos em duas seções visíveis de `RankingPage`: **Top 10** (`#01–#10`, com destaques de pódio) e **Posições 11 a 100** (`#11–#100`), ordenados por XP, aulas concluídas e horas estimadas.
- **Hidratação do catálogo (`useCourses.ts`)**:
  - Os dados salvos no `localStorage` são mesclados sobre `INITIAL_COURSES`, garantindo que novos cursos, módulos e descrições adicionados ao catálogo apareçam automaticamente sem apagar o progresso anterior do usuário.
- **Build e assets estáticos (`vite.config.ts`)**:
  - O plugin `copy-unbundled-src-assets` copia `src/assets` para `dist/src/assets` durante o `vite build`, mantendo válidas em produção as URLs `/src/assets/images/...` definidas em `src/config/assets.ts`.
- **Fontes e estilos (`index.html` e `src/index.css`)**:
  - Tailwind CSS v4 via `@tailwindcss/vite`, fontes **Libre Caslon Text** (display) e **Plus Jakarta Sans** (body), paleta definida em `@theme` e respeito a `prefers-reduced-motion`.

## Integridade do Catálogo (9 cursos · 29 módulos · 203 aulas únicas)

Cada vídeo do YouTube aparece uma única vez em todo o catálogo, sem repetições dentro ou entre cursos. O curso **Engenharia Aeroespacial** inclui o **Módulo 6: Defesa Aeroespacial, Armas Orbitais e Geopolítica Alienígena** (16 vídeos de Isaac Arthur e 1 palestra do Professor HOC), e o curso **Tickle Your Brain** reúne 8 vídeos curados em 3 módulos (**AMV & OSTs**, **Música** e **Documentários**).

| Arquivo (`src/data/catalog/`) | ID do Curso | Módulos | Aulas | Duração | Idioma |
| :--- | :--- | :-: | :-: | :-: | :-: |
| `empreendedorismo.ts` | `empreendedorismo-marketing-gestao-empresas` | 2 | 15 | 12h 10m | PT-BR / EN |
| `obsidian.ts` | `obsidian-basico-ao-terminal-ia` | 2 | 14 | 8h 55m | EN |
| `aeroespacial.ts` | `engenharia-aeroespacial-propulsao` | 7 | 65 | 38h 40m | PT-BR / EN |
| `relacoesInternacionais.ts` | `relacoes-internacionais-geopolitica-politica` | 5 | 34 | 36h 45m | PT-BR / EN |
| `audiovisualIa.ts` | `audiovisual-voz-musica-ia` | 2 | 16 | 4h 10m | PT-BR / EN |
| `inteligenciaArtificial.ts` | `inteligencia-artificial-modelos-agentes` | 2 | 20 | 19h 55m | EN |
| `astropolitica.ts` | `astropolitics-space-futurism` | 4 | 26 | 17h 50m | EN |
| `arquiteturaCad.ts` | `arquitetura-desenho-tecnico-modelagem-3d` | 2 | 5 | 7h 40m | EN |
| `tickleYourBrain.ts` | `tickle-your-brain` | 3 | 8 | 1h 12m | EN |

## Chaves de Persistência (`localStorage`)

| Chave | Conteúdo |
| :--- | :--- |
| `ds_courses_v8` | Cursos (9 trilhas), aulas concluídas, avaliações e comentários |
| `ds_profile_v4` | Nome, e-mail, localidade, bio e foto em base64 |
| `ds_theme_v4` | Preferências visuais de cor (`titleColor` e `courseColor`) |
| `ds_notifications_v4` | Notificações lidas e não lidas (máximo de 25 registros) |
| `ds_login_streak_v1` | Registro diário da sequência de acessos consecutivos |

## Como Adicionar ou Editar Cursos

1. Crie ou edite o arquivo do curso em `src/data/catalog/`, normalizando os links de vídeo com `toYouTubeEmbedUrl` (`src/data/catalog/helpers.ts`).
2. Se houver nova capa ou banner, salve o arquivo em `src/assets/images/` e registre o caminho em `src/config/assets.ts`.
3. Registre o curso em `src/data/catalog/index.ts` dentro de `CATALOG_COURSES`.
4. Atualize `src/data/catalog/sections.ts` e `src/data/catalog/heroSlides.ts` se o curso precisar de metadados de seção ou slide no banner principal.
5. Se alterar a estrutura de aulas/módulos de cursos existentes, avalie incrementar `APP_CONFIG.storageKey` em `src/config/constants.ts`.
