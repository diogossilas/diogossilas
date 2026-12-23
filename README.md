# Plataforma Diogo Silas — Guia Completo de Apresentação e Arquitetura

Seja muito bem-vindo a este espaço. Se esta é a primeira vez que você abre o repositório e ainda não teve contato com os arquivos internos do projeto, fique tranquilo: este guia foi escrito justamente para acompanhá-lo, passo a passo, desde a visão geral da plataforma até a função de cada pasta responsável pela interface e pela lógica de funcionamento.

---

## 1. Sobre o que trata esta plataforma

A plataforma **Diogo Silas** consiste em um ambiente web independente de aprendizagem contínua, concebido para reunir trilhas temáticas organizadas e conteúdos audiovisuais do **Canal Diogo Silas** no YouTube em um só lugar. Em vez de dispersar a atenção do visitante entre abas soltas e anúncios, o projeto privilegia a serenidade visual, a clareza tipográfica e a facilidade de navegação tanto em computadores quanto em celulares e tablets.

Sob essa ótica, a experiência inteira gira em torno de uma paleta sóbria e acolhedora — fundo preto profundo, textos em branco limpo e detalhes pontuais em dourado, bordô e azul-real —, na qual cada cor cumpre um papel específico. Dessa forma, os títulos principais das aulas destacam-se em dourado, os textos de apoio permanecem em branco para assegurar leitura confortável, o botão de aula concluída assume tom vermelho bordô quando confirmado e o envio de comentários preserva o acento azul.

---

## 2. Como a experiência está organizada para quem navega

Ao aceder à página inicial, o leitor encontra uma barra de navegação superior fixa, composta pela marca **Diogo Silas**, pelos atalhos **Início**, **Cursos** e **Sobre**, por uma caixa de pesquisa instantânea e pela foto circular que conduz à página de perfil. Em dispositivos menores — celulares e tablets, inclusive na posição horizontal —, essa estrutura converte-se automaticamente em um botão de menu hambúrguer que, ao ser acionado, cobre toda a tela e reúne pesquisa, links principais e identificação do aluno de modo descomplicado.

Logo abaixo do emblema inicial, o catálogo apresenta quatro grandes eixos temáticos, totalizando doze cursos estruturados em cartões verticais de proporção **3:4**:

1. **Tecnologia, IA e Negócios** — reúne *Empreendedorismo, Negócios e Carreira*, *Engenharia de Prompt e LLMs* e *Segundo Cérebro e Arquitetura Cognitiva*.
2. **Desenvolvimento Pessoal e Psicologia** — abrange *Psicologia, Personalidade e Comportamento*, *Reflexões e Desenvolvimento Pessoal* e *Relacionamentos e Sedução*.
3. **Filosofia, Política, História e Sociedade** — contempla *Ciências Políticas e Geopolítica*, *Filosofia, Ética e Espiritualidade* e *História e Sociologia*.
4. **Cultura, Artes e Entretenimento** — agrega *Animes e Mangás*, *Literatura e Ficção* e *Música, Séries e Artes*.

Além disso, a busca funciona de maneira imediata e sem alterar o desenho da página ao fundo. Basta começar a digitar qualquer palavra-chave — mesmo sem acentuação — para que um painel suspenso exiba resultados correspondentes em títulos de aulas, módulos, cursos e nome do canal. Ao clicar em um item específico, o sistema direciona o visitante exatamente ao vídeo desejado.

Na página do vídeo, os módulos já se iniciam abertos por padrão, acompanhados de uma barra fina dourada que mede o andamento do curso e de um botão **Recolher tudo / Abrir tudo** bastante visível à direita. Cada aula é representada por um círculo ligado ao próximo por uma linha vertical contínua, formando uma corrente que se ilumina em dourado conforme o aluno confirma seu avanço. Abaixo dessa lista encontra-se um botão único e direto que conclui a etapa atual e conduz automaticamente ao próximo conteúdo — inclusive saltando para a primeira aula do próximo curso do mesmo grupo temático quando o atual chega ao fim. Por fim, ao retornar à página inicial saindo de um vídeo, a rolagem posiciona a tela diretamente sobre o cartão do curso visitado.

Todos os vídeos incorporados nesta versão apontam para o link oficial do **Canal Diogo Silas**:
`https://youtu.be/e5pV5vIsvcs?si=dMFPQnqVpap6OG_d` (incorporado via `https://www.youtube.com/embed/e5pV5vIsvcs`).

---

## 3. Como funciona a arquitetura de software (pasta por pasta)

Para que você consiga se orientar sem esforço, imagine o código como uma casa bem dividida: há o cômodo onde moram as configurações gerais, o lugar em que se guardam as informações dos cursos, a oficina que calcula o progresso e, por último, a vitrine que desenha tudo na tela. A estrutura abaixo traduz essa organização fielmente:

```text
/
├── docs/
│   └── ARQUITETURA.md                # Resumo técnico rápido de referência
├── public/
│   └── assets/
│       └── aistudio/                 # Imagens estáticas (emblema e capas padrão)
├── index.html                        # Documento HTML raiz e carregamento das fontes
├── package.json                      # Dependências e comandos de execução
├── vite.config.ts                    # Configuração do empacotador Vite
└── src/
    ├── main.tsx                      # Porta de entrada que inicia a aplicação React
    ├── index.css                     # Estilos globais, Tailwind v4 e barra de rolagem
    ├── App.tsx                       # Maestro que alterna entre Início, Aula e Perfil
    │
    ├── config/                       # Regras e valores centralizados do sistema
    │   ├── assets.ts                 # Caminhos das imagens e logotipos
    │   ├── constants.ts              # Textos da interface e chaves do navegador
    │   ├── theme.ts                  # Definições de cores, fontes e superfícies
    │   └── index.ts                  # Ponto único de exportação das configurações
    │
    ├── types/                        # Contratos TypeScript (formato dos dados)
    │   ├── course.types.ts           # Define o que é um curso, módulo, aula e perfil
    │   └── index.ts
    │
    ├── data/                         # Onde residem os cursos e módulos exibidos
    │   ├── localCourses.ts           # Catálogo dos 4 temas, 12 cursos e vídeo oficial
    │   ├── youtubeCourses.ts         # Espaço reservado caso deseje separar fontes futuras
    │   └── index.ts
    │
    ├── utils/                        # Ferramentas puras de cálculo e pesquisa
    │   ├── courseHelpers.ts          # Progresso, média das notas e busca sem acentos
    │   └── index.ts
    │
    ├── hooks/                        # Memória e lógica reativa da aplicação
    │   ├── useCourses.ts             # Gerencia catálogo, curso/aula ativa e salvamento
    │   ├── useVideoProgress.ts       # Controla conclusões, comentários e avaliações
    │   ├── useProfile.ts             # Guarda nome, e-mail, endereço, bio e foto
    │   ├── useCarousel.ts            # Orienta a rolagem horizontal dos cartões
    │   └── index.ts
    │
    ├── pages/                        # As três grandes telas vistas pelo visitante
    │   ├── HomePage.tsx              # Página inicial com emblema, temas e seção Sobre
    │   ├── CoursePage.tsx            # Sala de aula com player de vídeo e lista lateral
    │   ├── ProfilePage.tsx           # Espaço pessoal editável do aluno
    │   └── index.ts
    │
    └── components/                   # Peças menores que compõem a interface visual
        ├── layout/                   # Estrutura presente em todas as páginas
        │   ├── Navbar.tsx            # Barra superior, busca suspensa e menu em tela cheia
        │   ├── LogoBanner.tsx        # Emblema central de boas-vindas
        │   ├── AboutSection.tsx      # Apresentação institucional da plataforma
        │   ├── ColorCustomizer.tsx   # Módulo de paleta reservado para uso futuro
        │   ├── Footer.tsx            # Marca Diogo Silas, links sociais e direitos autorais
        │   └── index.ts
        │
        ├── course/                   # Blocos responsáveis pelo catálogo de cursos
        │   ├── CourseCard.tsx        # Cartão 3:4 com capa inteira e avaliação dourada
        │   ├── CourseCarousel.tsx    # Faixa horizontal navegável por setas e gesto
        │   └── index.ts
        │
        └── video/                    # Blocos que formam a experiência dentro da aula
            ├── VideoFrame.tsx        # Janela do reprodutor 16:9 do YouTube
            ├── VideoHeader.tsx       # Título dourado, nome da aula branco e botão concluir
            ├── CourseDescription.tsx # Resumo textual do curso
            ├── ProgressBar.tsx       # Barra fina dourada e botão Recolher/Abrir tudo
            ├── ModuleAccordion.tsx   # Módulos expansíveis com corrente vertical de progresso
            ├── LessonSidebar.tsx     # Coluna lateral com botão único de avanço
            ├── RatingSection.tsx     # Estrelas douradas e formulário bordô de avaliação
            ├── CommentSection.tsx    # Espaço de comentários com botão azul de envio
            ├── VideoPlayerView.tsx   # Integra todas as peças da página de vídeo
            └── index.ts
```

### Entendendo o papel da camada de interface (`components` e `pages`)

À medida que você explora a pasta `src/`, vale notar uma divisão intencional entre **páginas** e **componentes**. Enquanto as *páginas* (`src/pages/`) determinam o cenário completo que o usuário vê em determinado momento — por exemplo, o catálogo inicial ou a sala de vídeo —, os *componentes* (`src/components/`) atuam como blocos independentes que podem ser aprimorados sem comprometer o restante do sistema. Por conseguinte, quando se deseja alterar apenas a aparência de um cartão ou o botão de recolher módulos, basta intervir no arquivo correspondente (`CourseCard.tsx` ou `ProgressBar.tsx`), preservando intactas todas as demais áreas.

### Entendendo o papel da camada lógica (`data`, `utils`, `hooks` e `config`)

Do outro lado dessa arquitetura, a lógica mantém-se desacoplada do visual. Os arquivos de `src/config/` centralizam rótulos e constantes, evitando repetições; já `src/data/localCourses.ts` concentra todo o conteúdo pedagógico e o link oficial do vídeo do **Canal Diogo Silas**. As funções em `src/utils/courseHelpers.ts` cuidam de tarefas objetivas, como normalizar acentos na busca e calcular a média das avaliações. Por sua vez, os *hooks* em `src/hooks/` funcionam como a memória viva do site, comunicando-se com o armazenamento local do navegador (`localStorage`) para que o usuário não perca o progresso das aulas, os comentários nem os dados preenchidos no perfil ao fechar a janela.

---

## 4. Persistência de dados no navegador

Como a plataforma privilegia simplicidade e funcionamento imediato sem exigir criação de conta ou servidor externo, as informações ficam gravadas diretamente no navegador de quem a utiliza, por meio de três chaves distintas:

| Chave no `localStorage` | Finalidade |
| :--- | :--- |
| `ds_courses_v4` | Registra aulas marcadas como concluídas, avaliações e comentários de cada curso. |
| `ds_profile_v1` | Conserva nome, e-mail, endereço, breve bio e imagem de perfil enviada pelo usuário. |
| `ds_theme_v3` | Mantém as preferências visuais padrão (títulos e cartões em branco). |

Dessa maneira, se algum dia você alterar a lista inicial de cursos em `src/data/localCourses.ts` e quiser que navegadores antigos recebam imediatamente a novidade, basta incrementar o número da constante `storageKey` em `src/config/constants.ts`.

---

## 5. Tecnologias que sustentam o projeto

No tocante à base técnica, a aplicação apoia-se em ferramentas consolidadas e leves, capazes de garantir carregamento ágil e manutenção descomplicada:

- **React 19** — organiza a interface em componentes reutilizáveis e atualiza apenas o que muda na tela.
- **TypeScript** — confere segurança aos dados e ajuda a evitar erros antes mesmo de o site entrar no ar.
- **Vite** — acelera o ambiente de desenvolvimento e prepara o pacote final otimizado.
- **Tailwind CSS v4** — possibilita estilizar cores, espaçamentos, responsividade e tipografia de modo consistente.
- **Lucide React** — fornece ícones limpos e uniformes para botões, pesquisa, setas e redes sociais.

---

## 6. Como executar o projeto no seu computador

Caso deseje testar ou personalizar a plataforma localmente, o processo exige apenas três passos simples no terminal, dentro da pasta principal do projeto:

1. **Instale as dependências necessárias:**
   ```bash
   npm install
   ```
2. **Inicie o servidor local de desenvolvimento:**
   ```bash
   npm run dev
   ```
3. **Abra no navegador o endereço indicado**, normalmente `http://localhost:3000`.

Se precisar gerar a versão final pronta para publicação, execute `npm run build`. Além disso, para conferir rapidamente se não existe nenhum erro de digitação ou tipagem no código, recorra ao comando `npm run lint`.

---

## 7. Como personalizar cursos, vídeos e redes sociais

Ao longo do tempo, é natural que você deseje incluir novos temas ou substituir algum vídeo. Para isso, proceda da seguinte forma:

- **Trocar ou adicionar aulas e vídeos**: edite `src/data/localCourses.ts`, respeitando a estrutura de `COURSE_SECTIONS` e usando sempre o formato de incorporação `https://www.youtube.com/embed/CODIGO_DO_VIDEO`.
- **Atualizar a foto de capa ou o emblema**: substitua os caminhos em `src/config/assets.ts` e posicione os arquivos dentro de `public/assets/aistudio/`.
- **Ajustar links das redes sociais**: modifique a lista `SOCIAL_LINKS` em `src/components/layout/Footer.tsx`, atualmente configurada para Facebook, Instagram, X, LinkedIn, Threads e YouTube com o identificador `/diogossilas` e assinatura final `@diogossilas`.

Para uma visão sintética e direta de referência rápida, consulte também o arquivo [docs/ARQUITETURA.md](docs/ARQUITETURA.md).
