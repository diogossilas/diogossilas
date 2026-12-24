# Diogo Silas

O **Diogo Silas** é uma plataforma web gratuita e independente de aprendizagem contínua. Ela reúne aulas, palestras e conferências públicas do YouTube e as organiza em trilhas temáticas estruturadas. Além disso, dispensa cadastro e servidor externo, pois o navegador guarda localmente todo o progresso, o perfil, as avaliações, os comentários e as notificações.

***

## Identidade Visual e Direção Artística

Toda a interface e as capas dos cursos seguem uma direção de arte inspirada na estética etérea e épica de **Yoshitaka Amano**. Essa influência, por sua vez, foi reinterpretada sob o tema da exploração espacial e do conhecimento clássico.

### Capas e banners

- **Seis ilustrações pintadas** (`src/assets/images/amano_*.jpg`), em proporção vertical de **3:4**, combinam motivos celestiais, astrolábios, cidadelas orbitais e formas fluidas.
- **Duas ilustrações vetoriais em técnica mista** (`src/components/course/AmanoVectorCover.tsx`) ilustram os cursos *IA para Áudio, Música e Audiovisual* e *Arquitetura, Desenho Técnico e Modelagem 3D*.

### Elementos de marca e de usuário

- **Monograma DS** (`BrandEmblem.tsx`): é um símbolo celestial com órbita dourada, em bordô, azul-real e dourado. Aparece ampliado, com **48×48 px**, na barra superior (`Navbar.tsx`) e preserva os **32×32 px** no rodapé (`Footer.tsx`).
- **Avatares circulares** (`UserAvatar.tsx`): fotos de perfil e iniciais surgem sempre em formato circular (`rounded-full`). Isso vale para toda a plataforma: barra de navegação (desktop e menu móvel), slide de perfil do carrossel, página de Ranking, página Meu Perfil, avaliações, comentários e respostas.

### Paleta e tipografia

| Elemento | Valores | Aplicação |
| :--- | :--- | :--- |
| Fundos | `#050507` / `#0A0A0C` | Preto profundo, base de todas as telas |
| Superfícies | `#14161C` / `#1B1E25` | Cinza-chumbo, para cartões e painéis |
| Acentos | `#C9A227` / `#DFBA46`, `#7F142B`, `#1D4ED8` | Dourado, vermelho bordô e azul-real |
| Texto de destaque | `#F4F4F1` | Títulos e realces |
| Texto de leitura | `#C8CDD6` / `#D6DBE4` | Corpo do texto |
| Fonte de títulos | **Libre Caslon Text** | Títulos de destaque |
| Fonte de leitura | **Plus Jakarta Sans** | Textos corridos e controles de interface |

***

## Experiência e Funcionalidades

### 1. Cabeçalho e navegação global (`Navbar.tsx`)

A barra superior é fixa e tem **76 px** de altura, o que lhe garante presença e boa legibilidade. Quanto à disposição, os elementos distribuem-se assim:

- **Extrema esquerda**: o monograma **DS** (`48×48 px`) acompanha o nome **Diogo Silas**.
- **Centro**: cinco atalhos levam a **Início**, **Sobre**, **Cursos**, **Ranking** e **Meu Perfil**.
- **Direita**: há uma central de notificações com contador de itens não lidos e uma barra de pesquisa instantânea. A busca ignora acentos e diferenças entre maiúsculas e minúsculas, filtra aulas, módulos e cursos, e se recolhe em ícone de lupa abaixo de `1120px`. Ao lado dela fica a **foto de perfil circular**.
- **Dispositivos móveis (`< 960px`)**: abre-se um menu em tela cheia, com busca, atalhos, notificações recentes e acesso ao perfil. A barra mantém os mesmos `76 px` de altura e a logo ampliada de `48×48 px`.

### 2. Página inicial (`HomePage.tsx`)

**Carrossel de destaques** (`LogoBanner.tsx`)

- Possui **nove slides**. O primeiro é uma prévia ao vivo de **Meu Perfil**, com avatar circular, nome, `@handle`, patente, bio, estatísticas e barras de XP, e é clicável. Os oito seguintes apresentam os cursos no estilo de Amano.
- Cada slide dura **quatro segundos** (`SLIDE_INTERVAL_MS = 4000`), e a troca ocorre automaticamente.
- A troca é pausada quando o **mouse** (`pointerType === 'mouse'`) pousa sobre o carrossel ou quando o dedo o **segura** em telas sensíveis ao toque (`onTouchStart`). Ao retirar o mouse ou soltar o dedo, a contagem de quatro segundos recomeça.

**Seção Cursos** (`CourseCarousel.tsx` e `CourseCard.tsx`)

- O bloco é **centralizado, com margens laterais simétricas** (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10`).
- O título **Cursos** e o contador ficam alinhados à esquerda, dentro desse bloco.
- A grade se adapta à tela: **duas colunas** no celular, **três** no tablet e **quatro** no desktop, com duas fileiras simétricas para os oito cursos.
- Cada cartão exibe capa **3:4**, título, nota com estrela dourada, total de aulas e duração estimada. Quando há aulas concluídas, mostra também uma barra de progresso dourada.

**Seção Sobre a Plataforma** (`AboutSection.tsx`)

- Usa o mesmo contêiner centralizado da seção de cursos (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10`), o que uniformiza as margens laterais da página.
- Os títulos **Sobre a Plataforma** e **Orientações de navegação** permanecem à esquerda.
- Os parágrafos têm recuo na primeira linha (`indent-6 sm:indent-8`), e a lista de orientações é recuada (`pl-9 sm:pl-12`), com marcadores dourados.

**Rodapé** (`Footer.tsx`)

- Conserva o layout original, em largura total, com monograma DS, descrição institucional, navegação em duas colunas e links sociais (`diogossilas`).

### 3. Catálogo atual

O catálogo reúne **8 cursos, 25 módulos e 178 aulas únicas**. Cada vídeo do YouTube aparece uma só vez, sem repetição entre cursos ou módulos.

| N.º | Curso | Módulos | Aulas | Duração | Idioma |
| :-: | :--- | :-: | :-: | :-: | :-: |
| 1 | **Empreendedorismo, Marketing e Gestão de Empresas** | 2 | 15 | 12h 10m | PT-BR / EN |
| 2 | **Obsidian: Do Básico ao Terminal com IA** | 2 | 14 | 8h 55m | EN |
| 3 | **Engenharia Aeroespacial, Propulsão e Mecha** | 6 | 48 | 29h 15m | PT-BR / EN |
| 4 | **Relações Internacionais e Ciência Política** | 5 | 34 | 36h 45m | PT-BR / EN |
| 5 | **IA para Áudio, Música e Audiovisual** | 2 | 16 | 4h 10m | PT-BR / EN |
| 6 | **Inteligência Artificial: Fundamentos e Agentes** | 2 | 20 | 19h 55m | EN |
| 7 | **Astropolítica e Futurismo Espacial** | 4 | 26 | 17h 50m | EN |
| 8 | **Arquitetura, Desenho Técnico e Modelagem 3D** | 2 | 5 | 7h 40m | EN |

### 4. Sala de aula (`CoursePage.tsx` e `components/video/`)

- **Reprodutor 16:9** (`VideoFrame.tsx`): as URLs incorporadas são normalizadas pela função `toYouTubeEmbedUrl`.
- **Cabeçalho da aula** (`VideoHeader.tsx`): mostra título, canal em dourado, duração e idioma, além do botão **Concluir aula / Concluída**.
- **Descrição e navegação** (`CourseDescription.tsx` e `LessonNavigation.tsx`): trazem os botões **Aula anterior** e **Próxima aula**.
- **Barra lateral de módulos** (`LessonSidebar.tsx` e `ModuleAccordion.tsx`): todos os módulos começam abertos. A barra exibe o progresso em dourado, permite concluir aulas individualmente ou por módulo e traz um botão único de avanço na base.
- **Avaliações e comentários** (`RatingSection.tsx` e `CommentSection.tsx`): ao lado de cada autor, aparecem o **avatar circular** (`UserAvatar`) e a patente atual. Isso vale para avaliações, comentários principais e respostas aninhadas. Ao publicar um item, o sistema salva junto a ele o avatar vigente do perfil.

### 5. Ranking e 17 patentes (`RankingPage.tsx`)

A página combina um painel de evolução (`RankProgressPanel.tsx`) com uma tabela classificatória. A tabela traz avatares circulares, horas estimadas, sequência diária (`streakDays`) e XP total. As regras de pontuação (`XP_RULES`) são estas:

- **+100 XP** por aula concluída.
- **+500 XP** por curso concluído.
- **+20 XP** por comentário ou resposta publicada, como bônus.

Há **17 patentes**, de **Recruta** (nível 1) a **Marechal** (nível 17), com equivalências no Exército, na Marinha e na Força Aérea. O XP máximo base é calculado dinamicamente e, no catálogo atual, corresponde a **21.800 XP**.

### 6. Meu Perfil (`ProfilePage.tsx`)

O perfil reúne capa panorâmica, **avatar circular sobreposto** (com botão circular para trocar a foto), nome, `@handle`, patente e nível, localidade, bio (até `240` caracteres) e estatísticas em linha. Ele se divide em três abas:

- **Visão Geral**.
- **Patentes**.
- **Editar Dados**: permite enviar imagens PNG, JPG ou WebP de até 2 MB, salvas em base64. Também restaura o avatar padrão e edita os dados cadastrais.

***

## Estrutura de Pastas

A organização do código segue o princípio da separação de responsabilidades: configuração, dados, lógica, componentes e páginas ficam em diretórios próprios. Para quem nunca mexeu no software, vale ler a árvore abaixo de cima para baixo, da raiz do projeto até o código-fonte em `src/`.

```md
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

***

## Persistência Local (`localStorage`)

Como a plataforma dispensa servidor, o navegador armazena os dados do usuário nas chaves a seguir:

| Chave | Conteúdo armazenado |
| :--- | :--- |
| `ds_courses_v8` | Catálogo dos 8 cursos, aulas concluídas, avaliações e comentários (com `avatarUrl`) |
| `ds_profile_v4` | Nome, e-mail, localidade, bio e foto em base64 |
| `ds_theme_v4` | Preferências visuais de cor (`titleColor` e `courseColor`) |
| `ds_notifications_v4` | Notificações lidas e não lidas (até 25 itens recentes) |
| `ds_login_streak_v1` | Registro diário da sequência de acessos consecutivos |

***

## Tecnologias e Comandos

O projeto se apoia nestas tecnologias: **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, **Lucide React** e **Google Fonts** (*Libre Caslon Text* e *Plus Jakarta Sans*). Para operá-lo, utilizam-se os comandos abaixo, executados no terminal:

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento (http://localhost:3000)
npm run dev

# Gerar o build de produção
npm run build

# Pré-visualizar o build
npm run preview

# Verificar os tipos TypeScript
npm run lint
```

***

## Personalização Rápida

Para adaptar a plataforma, siga estas orientações:

- **Cursos e aulas**: edite ou adicione arquivos em `src/data/catalog/` e normalize os links com `toYouTubeEmbedUrl`. Em seguida, registre o curso em `CATALOG_COURSES` (`src/data/catalog/index.ts`), atualize `sections.ts` e `heroSlides.ts` e incremente `APP_CONFIG.storageKey` em `src/config/constants.ts`.
- **Artes e emblemas**: adicione as imagens em `src/assets/images/` (ou `public/assets/aistudio/`) e atualize `src/config/assets.ts`.
- **Redes sociais do rodapé**: altere `SOCIAL_LINKS` em `src/components/layout/Footer.tsx`.