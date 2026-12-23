# Diogo Silas — Plataforma de Cursos e Aprendizado Contínuo

Plataforma educacional independente e moderna voltada para formação técnica aprofundada, curadoria de conteúdos do canal **Arrodes JP** e desenvolvimento contínuo em tecnologia, negócios, psicologia, filosofia e cultura.

---

## 🌟 Principais Recursos

1. **Catálogo Organizado por Temas**:
   - **Tecnologia, IA e Negócios** (Empreendedorismo, Engenharia de Prompt, Segundo Cérebro)
   - **Desenvolvimento Pessoal e Psicologia** (Psicologia, Reflexões, Relacionamentos)
   - **Filosofia, Política, História e Sociedade** (Geopolítica, Ética, História)
   - **Cultura, Artes e Entretenimento** (Animes, Literatura, Música)

2. **Cartões de Curso em Proporção 3:4**:
   - Design vertical elegante com imagem de capa full-bleed, sobreposição transparente e textos limpos em branco com avaliação dourada.
   - Navegação horizontal suave sem barra de rolagem visível abaixo dos carrosséis.

3. **Busca Instantânea Inteligente**:
   - Campo de pesquisa acessível na barra de navegação com painel suspenso em tempo real.
   - Busca por palavras-chave (sem acentos) em títulos de aulas/vídeos, módulos, cursos e canais, direcionando o usuário exatamente para a aula desejada.

4. **Player de Vídeo e Progresso em Corrente**:
   - Integração com embeds oficiais do YouTube (**Arrodes JP**).
   - Barra de progresso fina em cor sólida dourada com botão **Recolher tudo / Abrir tudo**.
   - Módulos abertos por padrão com círculos de conclusão conectados continuamente por uma linha vertical em estilo corrente.
   - Botão unificado abaixo da lista para **Concluir e próximo conteúdo**, com avanço automático para o primeiro vídeo do próximo curso do mesmo grupo ao finalizar o curso atual.

5. **Perfil do Aluno e Preferências**:
   - Página de perfil com gerenciamento de nome, e-mail, endereço, bio (até 240 caracteres) e alteração de foto (com validação de tamanho e tipo).
   - Persistência local (`localStorage`) para salvar progresso, comentários, avaliações e dados do usuário.

6. **Responsividade Avançada (Celular e Tablet)**:
   - Menu hambúrguer em tela cheia (100%) para telas menores (< 1100px) contendo barra de pesquisa, links de navegação e cartão de perfil do aluno.

7. **Redes Sociais e Rodapé**:
   - Links diretos para **Facebook**, **Instagram**, **X**, **LinkedIn**, **Threads** e **YouTube** sob o domínio `/diogossilas`.
   - Marca **Diogo Silas** e assinatura `@diogossilas`.

---

## 🛠️ Tecnologias Utilizadas

- **React 19** & **TypeScript**
- **Vite** & **Tailwind CSS v4**
- **Lucide React** (ícones vetoriais modernos)
- **HTML5 Embed** (reprodutor de vídeo do YouTube)

---

## 📂 Arquitetura do Projeto

Para detalhes completos sobre a estrutura de pastas, componentes, fluxos de navegação e chaves de armazenamento local, consulte o documento [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

---

## 🚀 Como Executar o Projeto Localmente

1. Instancie as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse no navegador em `http://localhost:3000`.
