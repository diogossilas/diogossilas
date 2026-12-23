# Arquitetura do Sistema — DS (Diogo Silas)

Este documento mapeia a estrutura de pastas, arquivos, recursos de mídia, temas, navegação e persistência local da plataforma.

## Estrutura de Pastas

```text
/
├── docs/
│   └── ARQUITETURA.md                # Este documento de referência
├── public/
│   └── assets/
│       └── aistudio/
│           ├── perfil-ds-emblema-21x4_48db0e39.png   # Banner largo (reserva)
│           ├── perfil-ds-emblema16x9_90119ecb.png    # Emblema principal e capa padrão 3:4
│           └── perfil-ds-emblema_4690db56.png        # Emblema compacto
└── src/
    ├── config/                       # Variáveis e constantes centralizadas
    │   ├── assets.ts                 # Caminhos das imagens
    │   ├── constants.ts              # Configurações gerais, chaves localStorage e textos
    │   ├── theme.ts                  # Tokens de cor (preto, branco, bordô, azul-real e dourado)
    │   └── index.ts
    ├── types/                        # Tipagens TypeScript
    │   ├── course.types.ts           # Course, CourseSectionConfig, Module, Lesson, UserProfile
    │   └── index.ts
    ├── utils/                        # Funções auxiliares puras
    │   ├── courseHelpers.ts          # Progresso, médias, busca instantânea sem acentos
    │   └── index.ts
    ├── hooks/                        # Lógica de estado reutilizável
    │   ├── useCourses.ts             # Cursos, seções, aula ativa e localStorage
    │   ├── useCarousel.ts            # Rolagem lateral por setas nos carrosséis
    │   ├── useVideoProgress.ts       # Progresso, conclusão de aula/módulo e avanço automático
    │   ├── useProfile.ts             # Dados do perfil (nome, e-mail, endereço, bio e foto)
    │   └── index.ts
    ├── data/                         # Catálogo organizado por tema
    │   ├── localCourses.ts           # 4 temas, 12 cursos e vídeo oficial do Canal Diogo Silas
    │   ├── youtubeCourses.ts         # Reserva vazia (conteúdo unificado por tema)
    │   └── index.ts
    ├── components/
    │   ├── layout/                   # Estrutura fixa das páginas
    │   │   ├── Navbar.tsx            # Menu desktop + hambúrguer 100% tela cheia (< 1100px) + busca suspensa
    │   │   ├── LogoBanner.tsx        # Emblema inicial DS em destaque
    │   │   ├── AboutSection.tsx      # Seção editorial Sobre a Plataforma
    │   │   ├── ColorCustomizer.tsx   # Componente auxiliar de cores (reserva)
    │   │   ├── Footer.tsx            # Marca Diogo Silas branca, navegação, redes (/diogossilas) e @diogossilas
    │   │   └── index.ts
    │   ├── course/                   # Componentes do catálogo
    │   │   ├── CourseCard.tsx        # Cartão 3:4 full-bleed com título branco e avaliação dourada
    │   │   ├── CourseCarousel.tsx    # Carrossel horizontal sem scrollbar visível abaixo
    │   │   └── index.ts
    │   └── video/                    # Componentes da página de vídeo/aula
    │       ├── VideoFrame.tsx        # Iframe 16:9 do YouTube
    │       ├── VideoHeader.tsx       # Título dourado, aula branca e botão vermelho de conclusão
    │       ├── CourseDescription.tsx # Descrição com título dourado e texto branco
    │       ├── ProgressBar.tsx       # Barra fina sólida dourada + botão Recolher tudo / Abrir tudo
    │       ├── ModuleAccordion.tsx   # Módulos abertos por padrão com corrente vertical contínua
    │       ├── LessonSidebar.tsx     # Painel lateral com botão único Concluir e próximo
    │       ├── RatingSection.tsx     # Avaliação com estrelas douradas e botão bordô
    │       ├── CommentSection.tsx    # Comentários com botão azul
    │       ├── VideoPlayerView.tsx   # Composição completa da tela de aula
    │       └── index.ts
    ├── pages/                        # Páginas principais
    │   ├── HomePage.tsx              # Início, 4 temas de cursos e Sobre
    │   ├── CoursePage.tsx            # Página da aula com avanço entre cursos do mesmo grupo
    │   ├── ProfilePage.tsx           # Perfil editável (nome, e-mail, endereço, foto e bio)
    │   └── index.ts
    ├── App.tsx                       # Navegação entre Home, Curso e Perfil + retorno ao cartão
    ├── index.css                     # Tailwind v4, tipografia e scrollbar global estilizada
    └── main.tsx                      # Ponto de entrada React
```

## Principais Fluxos Implementados

- **Busca instantânea sem alterar a página**: `searchPlatformContent` (`src/utils/courseHelpers.ts`) busca por palavras-chave (ignorando acentos) em títulos de aulas/vídeos, módulos, cursos e canais. Ao clicar em um resultado no painel suspenso, o aplicativo abre diretamente o curso na aula escolhida.
- **Responsividade (Celular e Tablet)**: abaixo de `1100px`, a `Navbar` exibe logo **Diogo Silas** e botão hambúrguer que abre um menu 100% em tela cheia com busca, links principais e perfil (com linha horizontal acima da foto e nome do aluno).
- **Progresso em corrente**: os módulos iniciam abertos por padrão, com opção **Recolher tudo / Abrir tudo** destacada à direita do progresso. Os círculos de conclusão ficam ligados por uma linha vertical contínua que fica dourada conforme as etapas são confirmadas.
- **Avanço automático entre cursos**: ao concluir a última aula de um curso, o botão avança automaticamente para a primeira aula do próximo curso dentro do mesmo grupo temático. Ao sair de um vídeo para a página inicial, a tela rola diretamente até o cartão do curso.
- **Rodapé e Redes**: exibe **Diogo Silas** em branco ao lado do ícone, links sociais (`/diogossilas`) para Facebook, Instagram, X, LinkedIn, Threads e YouTube, e copyright `© 2026 DS — Diogo Silas` finalizado com `@diogossilas`.

## Chaves de Persistência (`localStorage`)

| Chave | Conteúdo |
| :--- | :--- |
| `ds_courses_v4` | Cursos, aulas concluídas, avaliações e comentários |
| `ds_profile_v1` | Nome, e-mail, endereço, bio e foto em base64 do perfil |
| `ds_theme_v3` | Preferências visuais padrão (títulos e cartões em branco) |

## Como Adicionar ou Editar Cursos

1. Edite `src/data/localCourses.ts` em uma das categorias de `COURSE_SECTIONS`:
   - `tecnologia` — Tecnologia, IA e Negócios
   - `desenvolvimento` — Desenvolvimento Pessoal e Psicologia
   - `filosofia` — Filosofia, Política, História e Sociedade
   - `cultura` — Cultura, Artes e Entretenimento
2. Se alterar a estrutura inicial de cursos, incremente `APP_CONFIG.storageKey` em `src/config/constants.ts`.
