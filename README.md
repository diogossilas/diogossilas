# Diogo Silas

O **Diogo Silas** é uma plataforma web gratuita e independente de aprendizagem contínua. Ela reúne aulas, palestras e conferências públicas do YouTube e as organiza em trilhas temáticas estruturadas. Além disso, dispensa cadastro e servidor externo, pois o navegador guarda localmente todo o progresso, o perfil, as avaliações, os comentários e as notificações.

***

## Identidade Visual e Direção Artística

Toda a interface e as capas dos cursos seguem uma direção de arte inspirada na estética etérea e épica de **Yoshitaka Amano**. Essa influência foi reinterpretada sob o tema da exploração espacial, do sistema solar e do conhecimento clássico, utilizando bordô, azul-real e dourado.

### Capas e banners

- **Sete ilustrações pintadas** (`src/assets/images/amano_*.jpg`), em proporção vertical de **3:4**, combinam motivos celestiais, astrolábios, cidadelas orbitais e formas fluidas — incluindo a capa exclusiva de *Tickle Your Brain* (`amano_tickle_brain_1798197430893.jpg`).
- **Duas ilustrações vetoriais em técnica mista** (`src/components/course/AmanoVectorCover.tsx`) ilustram os cursos *Áudio e Música com IA* e *Arquitetura e Modelagem 3D*.
- **Bordas angulares**: todos os cartões, painéis, botões e campos utilizam bordas próximas de `3px` (`rounded-[3px]`), mantendo coesão visual em toda a plataforma.

### Elementos de marca e de usuário

- **Monograma DS** (`BrandEmblem.tsx`): símbolo celestial com órbita dourada, em bordô, azul-real e dourado. Aparece ampliado (**48×48 px**) na barra superior (`Navbar.tsx`), em destaque no carregador de página (`PageLoader.tsx`) e em **32×32 px** no rodapé (`Footer.tsx`).
- **Avatares circulares** (`UserAvatar.tsx`): fotos de perfil e iniciais surgem sempre em formato circular (`rounded-full`) na barra de navegação, no slide de perfil do carrossel, no Ranking, em Meu Perfil, nas avaliações e nos comentários.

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

A barra superior é fixa e tem **76 px** de altura:

- **Extrema esquerda**: monograma **DS** (`48×48 px`) ao lado do nome **Diogo Silas**.
- **Centro**: cinco atalhos na ordem **Início**, **Cursos**, **Sobre**, **Ranking** e **Perfil**.
- **Direita**: central de notificações com contador de itens não lidos, barra de pesquisa instantânea (que ignora acentos e diferenças entre maiúsculas e minúsculas e recolhe em ícone de lupa abaixo de `1120px`) e a **foto de perfil circular**.
- **Dispositivos móveis (`< 960px`)**: menu hambúrguer em tela cheia com busca, atalhos, notificações recentes e acesso ao perfil.

### 2. Tela de carregamento (`PageLoader.tsx`)

Durante o carregamento assíncrono das páginas internas, um indicador de tela cheia exibe o monograma **DS** ampliado dentro de um círculo dourado giratório, acompanhado pelo texto **Carregando página** em branco sem negrito (`font-normal`) e três reticências animadas também em branco.

### 3. Página inicial (`HomePage.tsx`)

**Carrossel de destaques** (`LogoBanner.tsx`)

- Possui **10 slides**. O primeiro é uma visão geral clicável de **Meu Perfil** (com avatar circular, nome, `@diogossilas`, bio e estatísticas, sem exibir patente de 1 a 17 nem a seção de resumo de estudos, que permanece apenas na página de Perfil). Os nove seguintes apresentam os cursos no padrão Yoshitaka Amano.
- Cada slide permanece ativo por **quatro segundos** (`SLIDE_INTERVAL_MS = 4000`), com pausa automática ao passar o mouse (`pointerType === 'mouse'`) ou segurar o toque em telas móveis.

**Seção Cursos** (`CourseCarousel.tsx` e `CourseCard.tsx`)

- Contêiner centralizado (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10`), com grade responsiva de **2 colunas** no celular, **3** no tablet e **4** no desktop.
- Cada cartão exibe capa **3:4**, título objetivo, **nota numérica** com estrela dourada, **quantidade de aulas** e **duração em horas e minutos**, além de barra de progresso dourada quando há aulas concluídas.

**Seção Sobre a Plataforma** (`AboutSection.tsx`)

- Alinhada ao mesmo contêiner centralizado da seção de cursos, com os títulos **Sobre a Plataforma** e **Orientações de navegação** à esquerda.
- Os parágrafos iniciam alinhados diretamente à margem esquerda, sem recuo inicial, e a lista de orientações apresenta quatro etapas com marcadores dourados.

**Rodapé** (`Footer.tsx`)

- Largura total com monograma DS, descrição institucional, navegação em duas colunas e **8 links sociais**: Facebook, Instagram, X, LinkedIn, Threads, YouTube, TikTok (`tiktok.com/diogossilas`) e GitHub (`github.com/diogossilas`).

### 4. Catálogo atual

O catálogo reúne **9 cursos, 29 módulos e 203 aulas únicas**. Cada vídeo do YouTube aparece uma só vez, sem repetição entre cursos ou módulos.

| N.º | Curso | Módulos | Aulas | Duração | Idioma |
| :-: | :--- | :-: | :-: | :-: | :-: |
| 1 | **Marketing e Gestão de Empresas** | 2 | 15 | 12h 10m | PT-BR / EN |
| 2 | **Obsidian: Aplicativo de Gestão** | 2 | 14 | 8h 55m | EN |
| 3 | **Engenharia Aeroespacial** | 7 | 65 | 38h 40m | PT-BR / EN |
| 4 | **Relações Internacionais e Política** | 5 | 34 | 36h 45m | PT-BR / EN |
| 5 | **Áudio e Música com IA** | 2 | 16 | 4h 10m | PT-BR / EN |
| 6 | **Inteligência Artificial e Agentes** | 2 | 20 | 19h 55m | EN |
| 7 | **Astropolítica e Espaço** | 4 | 26 | 17h 50m | EN |
| 8 | **Arquitetura e Modelagem 3D** | 2 | 5 | 7h 40m | EN |
| 9 | **Tickle Your Brain** | 3 | 8 | 1h 12m | EN |

Destaques recentes do catálogo:
- **Engenharia Aeroespacial** ganhou o **Módulo 6: Defesa Aeroespacial, Armas Orbitais e Geopolítica Alienígena**, reunindo 16 vídeos de futurismo e defesa espacial de **Isaac Arthur** e 1 palestra de **Professor HOC** sobre geopolítica extraterrestre.
- **Tickle Your Brain** traz uma curadoria pessoal dividida em **AMV & OSTs**, **Música** e **Documentários**, com pontos de vista e reflexões sobre cada indicação.

### 5. Sala de aula e vídeo flutuante persistente (`CoursePage.tsx`, `context/VideoPlayerContext.tsx` e `components/video/`)

- **Reprodutor 16:9 em tela cheia do contêiner** (`VideoFrame.tsx` e `PersistentVideoHost.tsx`): ocupa integralmente o espaço do quadro da aula (`absolute inset-0 w-full h-full`) e normaliza URLs via `toYouTubeEmbedUrl` com `rel=0`, `modestbranding=1`, `iv_load_policy=3`, `playsinline=1` e `enablejsapi=1`.
- **Mini-player flutuante persistente**: se o usuário sair da sala de aula com o vídeo em reprodução para visitar **Início**, **Sobre**, **Ranking** ou **Perfil**, o reprodutor migra para o canto inferior direito e pode ser arrastado livremente com o mouse. Ao abrir outro curso ou escolher outra aula do módulo, o mini-player é encerrado e a nova aula carrega normalmente.
- **Cabeçalho e descrição** (`VideoHeader.tsx`, `CourseDescription.tsx` e `LessonNavigation.tsx`): exibem título, canal em dourado, duração, idioma, descrição direta e botões **Aula anterior / Próxima aula**.
- **Barra lateral de módulos** (`LessonSidebar.tsx` e `ModuleAccordion.tsx`): módulos abertos por padrão, barra dourada de progresso, botões circulares de conclusão em todas as aulas e botão único de avanço na base.
- **Avaliação do curso** (`RatingSection.tsx`): exibida exclusivamente na última aula do último módulo de cada curso.
- **Comentários** (`CommentSection.tsx`): seção para dúvidas, reflexões e respostas aninhadas, com avatar circular e patente atual ao lado de cada autor.

### 6. Ranking e 17 patentes (`RankingPage.tsx`)

A página combina um painel de evolução (`RankProgressPanel.tsx`) com **duas seções classificatórias sempre visíveis**, totalizando **100 participantes** (usuário atual + 99 estudantes de `TOP_RANKING_COHORT`):

- **Top 10**: dez maiores pontuações de XP da plataforma, com destaque visual para os três primeiros colocados.
- **Posições 11 a 100**: os noventa colocados seguintes, ordenados por maior XP acumulado (critérios de desempate: aulas concluídas e horas estimadas).

As regras de pontuação (`XP_RULES`) são:
- **+100 XP** por aula concluída.
- **+500 XP** por curso concluído.
- **+20 XP** por comentário ou resposta publicada.

São **17 patentes**, de **Recruta** (nível 1) a **Marechal** (nível 17). No catálogo atual (203 aulas e 9 cursos), o XP máximo base é calculado dinamicamente em **24.800 XP**.

### 7. Meu Perfil (`ProfilePage.tsx`)

Identificado por **`@diogossilas`** e e-mail **`contato.diogosilas@gmail.com`**, o perfil reúne capa panorâmica, avatar circular sobreposto, bio (até `240` caracteres), resumo de estudos e estatísticas em linha, dividindo-se em três abas:

- **Visão Geral**: resumo de estudos, progresso consolidado e lista clicável dos 9 cursos.
- **Patentes**: trilha completa das 17 patentes.
- **Editar Dados**: upload de imagem PNG, JPG ou WebP de até 2 MB (salva em base64), restauração de avatar padrão e edição de dados cadastrais.

***

## Estrutura de Pastas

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
    ├── assets/images/                    # Capas 3:4 (incluindo arte Amano) e banners panorâmicos
    ├── config/                           # Configuração estática pura (assets, constants, ranks, theme)
    ├── context/                          # Estado global de reprodução persistente (VideoPlayerContext)
    ├── types/                            # Contratos TypeScript
    ├── services/                         # Persistência local (storage.ts) e streakService.ts
    ├── utils/                            # Regras puras (progresso, busca, XP, patentes e @handle)
    ├── data/                             # Catálogo dos 9 cursos, seções, slides e helpers de URL
    ├── hooks/                            # Hooks de domínio (useCourses, useProfile, useNotifications, useVideoProgress)
    ├── components/
    │   ├── layout/                       # Navbar, LogoBanner, AboutSection, Footer
    │   ├── navigation/                   # NotificationsList, SearchResultsList
    │   ├── course/                       # AmanoVectorCover, CourseCard, CourseCarousel
    │   ├── ranking/                      # RankProgressPanel
    │   ├── profile/                      # ProfileHeader, ProfileOverviewTab, ProfileRanksTab, ProfileEditForm
    │   ├── shared/                       # BrandEmblem, UserAvatar, PageLoader
    │   └── video/                        # PersistentVideoHost, VideoFrame, VideoHeader, LessonSidebar, etc.
    ├── pages/                            # HomePage, CoursePage, RankingPage, ProfilePage
    ├── App.tsx                           # Roteamento de views, lazy loading e provedor de vídeo persistente
    ├── index.css                         # Tailwind v4, tipografia, animações e scrollbars
    └── main.tsx                          # Ponto de entrada React
```

***

## Persistência Local (`localStorage`)

| Chave | Conteúdo armazenado |
| :--- | :--- |
| `ds_courses_v8` | Catálogo dos 9 cursos, aulas concluídas, avaliações e comentários (com `avatarUrl`) |
| `ds_profile_v4` | Nome, e-mail, localidade, bio e foto em base64 |
| `ds_theme_v4` | Preferências visuais de cor (`titleColor` e `courseColor`) |
| `ds_notifications_v4` | Notificações lidas e não lidas (até 25 itens recentes) |
| `ds_login_streak_v1` | Registro diário da sequência de acessos consecutivos |

***

## Tecnologias e Comandos

O projeto utiliza **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, **Lucide React** e **Google Fonts** (*Libre Caslon Text* e *Plus Jakarta Sans*).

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

- **Cursos e aulas**: edite ou adicione arquivos em `src/data/catalog/` e normalize os links com `toYouTubeEmbedUrl`. Registre o curso em `CATALOG_COURSES` (`src/data/catalog/index.ts`), atualize `sections.ts` e `heroSlides.ts` e, se alterar a estrutura de cursos já existentes, incremente `APP_CONFIG.storageKey` em `src/config/constants.ts`.
- **Artes e emblemas**: adicione imagens em `src/assets/images/` (ou `public/assets/aistudio/`) e atualize `src/config/assets.ts`.
- **Redes sociais do rodapé**: altere `SOCIAL_LINKS` em `src/components/layout/Footer.tsx`.