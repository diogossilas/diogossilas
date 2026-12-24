# Diogo Silas — Plataforma de Estudos e Curadoria

A **Diogo Silas** é uma plataforma web gratuita e independente de aprendizagem contínua que organiza aulas, palestras e conferências públicas do YouTube em trilhas temáticas estruturadas. Todo o progresso, perfil, avaliações, comentários e notificações são persistidos localmente no navegador, sem necessidade de cadastro ou servidor externo.

---

## Estilo Artístico e Identidade Visual

Toda a interface e as capas dos cursos seguem uma direção de arte inspirada na estética etérea e épica de **Yoshitaka Amano**, reinterpretada sob o tema de exploração espacial e conhecimento clássico:

- **Capas e banners**:
  - **6 ilustrações pintadas** (`src/assets/images/amano_*.jpg`) em proporção vertical **3:4**, unindo motivos celestiais, astrolábios, cidadelas orbitais e formas fluidas.
  - **2 ilustrações vetoriais em técnica mista** (`src/components/course/AmanoVectorCover.tsx`) para *IA para Áudio, Música e Audiovisual* e *Arquitetura, Desenho Técnico e Modelagem 3D*.
- **Monograma DS (`BrandEmblem.tsx`)**: símbolo celestial com órbita dourada em bordô, azul-real e dourado, ampliado para **48×48 px** na barra superior (`Navbar.tsx`) e preservado em **32×32 px** no rodapé (`Footer.tsx`).
- **Avatares circulares (`UserAvatar.tsx`)**: todas as fotos de perfil e iniciais de usuário são exibidas em formato estritamente circular (`rounded-full`) em **todo o site** — barra de navegação (desktop e menu móvel), slide de perfil no carrossel principal, página de Ranking, página Meu Perfil, avaliações de curso, comentários e respostas.
- **Paleta de cores**:
  - Fundos: preto profundo (`#050507` / `#0A0A0C`) e superfícies em cinza-chumbo (`#14161C` / `#1B1E25`).
  - Acentos: dourado (`#C9A227` / `#DFBA46`), vermelho bordô (`#7F142B`) e azul-real (`#1D4ED8`).
  - Tipografia principal: `#F4F4F1` (títulos e destaque) e `#C8CDD6` / `#D6DBE4` (leitura).
- **Tipografia**: **Libre Caslon Text** nos títulos de destaque e **Plus Jakarta Sans** na leitura e nos controles de interface.

---

## Experiência e Funcionalidades

### 1. Cabeçalho e navegação global (`Navbar.tsx`)
- Barra superior fixa com altura vertical ampliada (**76 px**) para melhor presença e leitura.
- **Extrema esquerda**: monograma **DS** ampliado (`48×48 px`) ao lado do nome **Diogo Silas**.
- **Centro**: cinco atalhos — **Início**, **Sobre**, **Cursos**, **Ranking** e **Meu Perfil**.
- **Direita**: central de notificações com contador de itens não lidos, barra de pesquisa instantânea (normaliza acentos e maiúsculas, filtrando aulas, módulos e cursos; recolhe para ícone de lupa abaixo de `1120px`) e **foto de perfil circular**.
- **Mobile (`< 960px`)**: menu em tela cheia com busca, atalhos, notificações recentes e acesso ao perfil, mantendo a mesma altura de barra (`76 px`) e logo ampliada (`48×48 px`).

### 2. Página inicial (`HomePage.tsx`)
1. **Carrossel de destaques (`LogoBanner.tsx`)**:
   - **9 slides**: abre com uma prévia ao vivo de **Meu Perfil** (avatar circular, nome, `@handle`, patente, bio, estatísticas e barras de XP — clicável para abrir o perfil) seguida pelos 8 cursos no estilo Yoshitaka Amano.
   - **Tempo por slide**: **4 segundos** (`SLIDE_INTERVAL_MS = 4000`), avançando automaticamente para a próxima imagem após esse intervalo.
   - **Pausa interativa**: ao posicionar o **mouse** sobre o carrossel (`pointerType === 'mouse'`) ou **segurar com o dedo** em telas sensíveis ao toque (`onTouchStart`), a troca é pausada imediatamente; ao retirar o mouse ou soltar o dedo, a contagem de 4 segundos recomeça e o carrossel volta a avançar.
2. **Seção Cursos (`CourseCarousel.tsx` e `CourseCard.tsx`)**:
   - Bloco inteiro **centralizado com margens laterais simétricas** (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10`).
   - Título **Cursos** e contador alinhados à esquerda dentro do bloco centralizado.
   - Grade responsiva equilibrada: **2 colunas** no celular, **3 colunas** no tablet e **4 colunas** no desktop (2 fileiras simétricas com os 8 cursos).
   - Cada cartão exibe capa **3:4**, título, nota com estrela dourada, total de aulas, duração estimada e barra de progresso dourada quando há aulas concluídas.
3. **Seção Sobre a Plataforma (`AboutSection.tsx`)**:
   - Alinhada ao mesmo contêiner centralizado da seção de cursos (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10`), criando margens laterais uniformes em toda a página.
   - Títulos (**Sobre a Plataforma** e **Orientações de navegação**) mantidos **à esquerda**.
   - Parágrafos de texto com **recuo/identação** na primeira linha (`indent-6 sm:indent-8`) e lista de orientações recuada (`pl-9 sm:pl-12`) com marcadores dourados.
4. **Rodapé (`Footer.tsx`)**:
   - Mantido no layout original em largura total, com monograma DS, descrição institucional, navegação em duas colunas e links sociais (`diogossilas`).

### 3. Catálogo atual (8 cursos · 25 módulos · 178 aulas únicas)

Cada vídeo do YouTube aparece uma única vez em todo o catálogo, sem repetições entre cursos ou módulos.

| # | Curso | Módulos | Aulas | Duração | Idioma |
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
- **Reprodutor 16:9 (`VideoFrame.tsx`)** com URLs incorporadas normalizadas por `toYouTubeEmbedUrl`.
- **Cabeçalho da aula (`VideoHeader.tsx`)** com título, canal em dourado, duração, idioma e botão **Concluir aula / Concluída**.
- **Descrição e navegação (`CourseDescription.tsx` e `LessonNavigation.tsx`)** com botões **Aula anterior** e **Próxima aula**.
- **Barra lateral de módulos (`LessonSidebar.tsx` e `ModuleAccordion.tsx`)** com todos os módulos abertos por padrão, progresso dourado, conclusão individual ou por módulo e botão único de avanço na base.
- **Avaliações e comentários (`RatingSection.tsx` e `CommentSection.tsx`)**: exibem o **avatar circular** (`UserAvatar`) e a patente atual ao lado de cada autor em avaliações, comentários principais e respostas aninhadas. Ao publicar um novo item, o avatar atual do perfil é salvo junto ao registro.

### 5. Ranking e 17 patentes (`RankingPage.tsx`)
- Painel de evolução (`RankProgressPanel.tsx`) + tabela classificatória com **avatares circulares**, horas estimadas, sequência diária (`streakDays`) e XP total.
- **Regras de XP (`XP_RULES`)**:
  - **+100 XP** por aula concluída;
  - **+500 XP** por curso concluído;
  - **+20 XP** por comentário ou resposta publicada (bônus).
- **17 patentes** de **Recruta** (nível 1) a **Marechal** (nível 17), com equivalências de Exército, Marinha e Força Aérea e XP máximo base calculado dinamicamente (**21.800 XP** no catálogo atual).

### 6. Meu Perfil (`ProfilePage.tsx`)
- Capa panorâmica, **avatar circular sobreposto** com botão circular de troca de foto, nome, `@handle`, patente/nível, localidade, bio (até `240` caracteres) e estatísticas em linha.
- Três abas: **Visão Geral**, **Patentes** e **Editar Dados** (upload de PNG, JPG ou WebP até 2 MB salvo em base64, restauração de avatar padrão e edição de dados cadastrais).

---

## Estrutura de Pastas

```text
/
├── README.md                             # Visão geral atualizada da plataforma
├── docs/
│   └── ARQUITETURA.md                    # Referência técnica complementar
├── public/
│   └── assets/aistudio/                  # Monograma DS, emblemas e avatar padrão
├── index.html                            # HTML raiz, metadados e Google Fonts
├── package.json                          # Dependências e scripts npm
├── tsconfig.json                         # Configuração TypeScript
├── vite.config.ts                        # Configuração Vite + cópia de src/assets no build
└── src/
    ├── main.tsx                          # Ponto de entrada React
    ├── index.css                         # Tailwind CSS v4, tokens e utilitários
    ├── App.tsx                           # Orquestração de views, scroll e lazy loading
    ├── assets/images/                    # Capas e banners locais (estilo Yoshitaka Amano)
    ├── config/                           # Constantes, assets, tema e patentes
    ├── types/                            # Contratos TypeScript (incl. avatarUrl em comentários/avaliações)
    ├── services/                         # Persistência localStorage e sequência diária
    ├── utils/                            # Funções puras (progresso, busca, XP, @handle)
    ├── data/catalog/                     # Os 8 cursos, seções, slides do banner e helpers
    ├── hooks/                            # useCourses, useProfile, useNotifications, useVideoProgress
    ├── pages/                            # HomePage, CoursePage, RankingPage, ProfilePage
    └── components/
        ├── layout/                       # Navbar, LogoBanner, AboutSection, Footer
        ├── navigation/                   # NotificationsList, SearchResultsList
        ├── course/                       # AmanoVectorCover, CourseCard, CourseCarousel
        ├── ranking/                      # RankProgressPanel
        ├── profile/                      # ProfileHeader, ProfileOverviewTab, ProfileRanksTab, ProfileEditForm
        ├── shared/                       # BrandEmblem, UserAvatar (circular), PageLoader
        └── video/                        # Player, cabeçalho, navegação, módulos, avaliações e comentários
```

---

## Persistência Local (`localStorage`)

| Chave | Conteúdo |
| :--- | :--- |
| `ds_courses_v8` | Catálogo dos 8 cursos, aulas concluídas, avaliações e comentários (com `avatarUrl`) |
| `ds_profile_v4` | Nome, e-mail, localidade, bio e foto em base64 |
| `ds_theme_v4` | Preferências visuais de cor (`titleColor` e `courseColor`) |
| `ds_notifications_v4` | Notificações lidas e não lidas (até 25 itens recentes) |
| `ds_login_streak_v1` | Registro diário da sequência de acessos consecutivos |

---

## Tecnologias e Comandos

- **React 19** · **TypeScript** · **Vite 8** · **Tailwind CSS v4** · **Lucide React** · **Google Fonts** (*Libre Caslon Text* e *Plus Jakarta Sans*).

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento (http://localhost:3000)
npm run dev

# Build de produção
npm run build

# Pré-visualizar build
npm run preview

# Verificação de tipos TypeScript
npm run lint
```

---

## Personalização Rápida

- **Cursos e aulas**: edite ou adicione arquivos em `src/data/catalog/`, normalize links com `toYouTubeEmbedUrl`, registre em `CATALOG_COURSES` (`src/data/catalog/index.ts`), atualize `sections.ts`/`heroSlides.ts` e incremente `APP_CONFIG.storageKey` em `src/config/constants.ts`.
- **Artes e emblemas**: adicione imagens em `src/assets/images/` (ou `public/assets/aistudio/`) e atualize `src/config/assets.ts`.
- **Redes sociais do rodapé**: altere `SOCIAL_LINKS` em `src/components/layout/Footer.tsx`.
