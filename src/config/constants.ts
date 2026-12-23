export const APP_CONFIG = {
  brandName: 'DS',
  storageKey: 'ds_courses_v4',
  profileStorageKey: 'ds_profile_v1',
  themeStorageKey: 'ds_theme_v3',
  carouselScrollFactor: 0.75,
  maxRatingStars: 5,
  defaultRating: 5,
  maxBioLength: 240,
} as const;

export const UI_LABELS = {
  nav: {
    home: 'Início',
    courses: 'Cursos',
    about: 'Sobre',
    searchAria: 'Pesquisar cursos',
    searchPlaceholder: 'Buscar cursos ou aulas...',
    closeSearchAria: 'Fechar pesquisa',
    profileAria: 'Abrir perfil do usuário',
    homeAria: 'Ir para o início',
    logoAlt: 'Logo DS',
  },
  home: {
    coursesSectionTitle: 'Cursos',
    youtubeSectionTitle: 'Vídeos do YouTube',
    carouselPrev: 'Anterior',
    carouselNext: 'Próximo',
    colorsButton: 'Cores',
    titleColorLabel: 'Cor dos títulos',
    courseColorLabel: 'Cor dos cursos',
    emptySearch: 'Nenhum curso encontrado para',
    clearSearch: 'Limpar busca',
  },
  about: {
    sectionTitle: 'Sobre a Plataforma',
    lead:
      'A DS reúne formação técnica aprofundada e curadoria criteriosa de conteúdos em um ambiente focado, organizado e livre de distrações.',
    items: [
      {
        index: '01',
        title: 'Trilhas Estruturadas',
        description:
          'Cursos divididos em módulos objetivos para você acompanhar cada etapa da sua evolução com clareza.',
      },
      {
        index: '02',
        title: 'Curadoria do YouTube',
        description:
          'Seleção cuidadosa de aulas gratuitas e masterclasses práticas para acelerar seus estudos diários.',
      },
      {
        index: '03',
        title: 'Experiência Personalizável',
        description:
          'Adapte as cores dos títulos e dos cartões ao seu estilo visual e registre seu progresso localmente.',
      },
    ],
  },
  profile: {
    title: 'Meu Perfil',
    subtitle: 'Gerencie suas informações pessoais, foto e preferências visuais.',
    backHome: 'Voltar ao início',
    photoLabel: 'Foto de perfil',
    changePhoto: 'Alterar foto',
    removePhoto: 'Remover',
    photoHint: 'PNG, JPG ou WebP até 2 MB.',
    photoErrorSize: 'A imagem selecionada excede 2 MB. Escolha um arquivo menor.',
    photoErrorType: 'Formato inválido. Selecione uma imagem PNG, JPG ou WebP.',
    nameLabel: 'Nome completo',
    namePlaceholder: 'Digite seu nome',
    emailLabel: 'E-mail',
    emailPlaceholder: 'seu@email.com',
    addressLabel: 'Endereço',
    addressPlaceholder: 'Rua, número, cidade — Estado',
    bioLabel: 'Breve bio',
    bioPlaceholder: 'Conte um pouco sobre você, seus interesses e objetivos de estudo...',
    saveButton: 'Salvar alterações',
    savedMessage: 'Perfil atualizado com sucesso.',
    appearanceTitle: 'Aparência dos Cursos e Títulos',
    appearanceSubtitle:
      'Escolha livremente como deseja combinar branco, preto, bordô, azul-real e dourado.',
  },
  footer: {
    tagline:
      'Plataforma independente de aprendizado contínuo em tecnologia, design e arquitetura de software.',
    navigationTitle: 'Navegação',
    contactTitle: 'Experiência',
    experienceNote:
      'Progresso de aulas, comentários e preferências de perfil salvos diretamente no seu navegador.',
    copyrightSuffix: 'Todos os direitos reservados.',
    closingNote: 'Estude no seu ritmo.',
  },
  video: {
    completeLesson: 'Concluir aula',
    completedLesson: 'Concluída',
    descriptionTitle: 'Descrição',
    ratingTitle: 'Avaliação',
    ratingPlaceholder: 'Escreva sua avaliação...',
    ratingSubmit: 'Avaliar',
    commentsTitle: 'Comentários',
    commentPlaceholder: 'Escreva um comentário...',
    commentSendAria: 'Enviar comentário',
    progressTitle: 'Progresso',
    defaultAuthor: 'Aluno',
    defaultDate: 'Agora',
  },
} as const;
