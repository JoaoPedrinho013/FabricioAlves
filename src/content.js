export const contact = {
  representative: 'Fabricio Alves',
  phoneDisplay: '+55 11 99963-1048',
  phoneTel: '+5511999631048',
  whatsappNumber: '5511999631048',
  whatsappMessage:
    'Olá, Fabricio. Vim pelo site da Comunidade Terapêutica Recuperando Vidas e gostaria de orientação sobre tratamento.',
};

export const pages = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'tratamentos', label: 'Tratamentos', icon: 'heart' },
  { id: 'eventos', label: 'Eventos', icon: 'calendar' },
  { id: 'aulas', label: 'Aulas e Atividades', icon: 'book' },
  { id: 'contato', label: 'Contato', icon: 'phone' },
];

export const differentiators = [
  'Tratamento para alcoolismo e dependência química',
  'Atendimento humanizado, com escuta e acolhimento',
  'Equipe capacitada para conduzir o processo terapêutico',
  'Atendimento para homens, mulheres e adolescentes',
  'Internação voluntária e involuntária',
  'Remoções 24 horas em todo o Brasil',
];

export const structure = [
  {
    title: 'Ambiente acolhedor',
    text: 'Rotina pensada para que a pessoa se sinta segura, cuidada e respeitada durante o tratamento.',
    icon: 'heart',
  },
  {
    title: 'Segurança e privacidade',
    text: 'Unidade em Suzano-SP, sem exposição do endereço exato no site, para preservar famílias e acolhidos.',
    icon: 'shield',
  },
  {
    title: 'Remoções 24h',
    text: 'Atendimento com ambulância ou veículo descaracterizado, conforme a necessidade de cada caso.',
    icon: 'ambulance',
  },
];

export const eventGallery = [
  { title: 'Natal na comunidade', image: '/eventos/natal.jpeg' },
  { title: 'Dia do Hot Dog', image: '/eventos/hot-dog.jpeg' },
  { title: 'Dia do Lanche', image: '/eventos/lanche.jpeg' },
  { title: 'Dia da Sopa', image: '/eventos/sopa.jpeg' },
  { title: 'Almoço comunitário', image: '/eventos/almoco.jpeg' },
];

export const classGallery = [
  { title: 'Atividades em grupo', image: '/aulas/Atividades em grupo.jpeg' },
  { title: 'Desenvolvimento pessoal', image: '/aulas/Desenvolvimento-pessoal.jpeg' },
  { title: 'Rodas de conversa', image: '/aulas/Rodas de conversa.jpeg' },
  { title: 'Rotina terapêutica', image: '/aulas/Rotina-terapeutica.jpeg' },
];

export const structureGallery = [
  { title: 'Café da manhã', image: '/home/cafe-manha.jpeg' },
  { title: 'Dormitórios', image: '/home/dormitorios.jpeg' },
  { title: 'Refeitório', image: '/home/refeitorio.jpeg' },
  { title: 'Piscina', image: '/home/piscina.jpeg' },
  { title: 'Capela', image: '/home/capela.jpeg' },
  { title: 'Área de lazer', image: '/home/lazer.jpeg' },
];

export const galleryPages = {
  eventos: {
    eyebrow: 'Eventos',
    title: 'Datas especiais que fortalecem o convívio e o pertencimento',
    text: 'Registros de momentos especiais da comunidade, como Natal, Dia do Hot Dog, Dia do Lanche, Dia da Sopa e almoço comunitário.',
    items: eventGallery,
  },
  aulas: {
    eyebrow: 'Aulas e Atividades',
    title: 'Rotina terapêutica com aprendizado, escuta e desenvolvimento pessoal',
    text: 'Registros de atividades em grupo, desenvolvimento pessoal, rodas de conversa e momentos da rotina terapêutica.',
    items: classGallery,
  },
};

export const servicesPage = {
  hero: {
    eyebrow: 'Tratamentos',
    title: 'Tratamento especializado para dependência química e alcoolismo em Suzano-SP',
    text: 'A dependência química e o alcoolismo afetam não apenas quem enfrenta o problema, mas também toda a família. Na CT Recuperando Vidas, oferecemos acolhimento, suporte especializado e um ambiente seguro para quem deseja reconstruir sua vida com dignidade e esperança.',
    highlight: 'Tratamento humanizado para dependentes químicos e pessoas com alcoolismo em Suzano-SP.',
  },
  intro:
    'Nossa abordagem combina tratamento humanizado, acompanhamento profissional e atividades terapêuticas que auxiliam na recuperação física, emocional e social do paciente.',
  sections: [
    {
      eyebrow: 'Modalidades de internação',
      title: 'Internação voluntária e involuntária',
      icon: 'shield',
      text: 'Cada situação exige uma abordagem adequada. Por isso, trabalhamos com modalidades de internação pensadas para diferentes momentos do cuidado.',
      items: [
        {
          title: 'Internação voluntária',
          text: 'Indicada para pessoas que reconhecem a necessidade de ajuda e desejam iniciar o tratamento por decisão própria.',
        },
        {
          title: 'Internação involuntária',
          text: 'Realizada conforme a legislação vigente, quando a dependência compromete a capacidade de decisão do paciente e coloca sua integridade física ou emocional em risco.',
        },
      ],
    },
    {
      eyebrow: 'Acolhimento',
      title: 'Tratamento humanizado',
      icon: 'heart',
      text: 'Acreditamos que cada pessoa possui uma história única. Nosso tratamento busca compreender as necessidades individuais de cada paciente, promovendo respeito, acolhimento e suporte durante todas as etapas da recuperação.',
    },
    {
      eyebrow: 'Rotina terapêutica',
      title: 'Terapias e desenvolvimento pessoal',
      icon: 'book',
      text: 'Utilizamos métodos reconhecidos no tratamento da dependência química, com atividades que apoiam o cuidado emocional, comportamental e familiar.',
      bullets: [
        'Terapia Cognitivo-Comportamental (TCC)',
        'Programa baseado nos Doze Passos',
        'Atendimento psicológico',
        'Atividades em grupo',
        'Desenvolvimento pessoal',
        'Orientação familiar',
        'Acompanhamento terapêutico',
      ],
    },
    {
      eyebrow: 'Equipe',
      title: 'Equipe preparada para ajudar',
      icon: 'users',
      text: 'Nossa equipe atua de forma integrada para oferecer um atendimento completo, proporcionando suporte emocional, orientação e acompanhamento durante todo o processo de recuperação.',
    },
    {
      eyebrow: 'Estrutura',
      title: 'Estrutura pensada para o bem-estar',
      icon: 'home',
      text: 'A CT Recuperando Vidas oferece um ambiente seguro, organizado e acolhedor, com espaços destinados ao convívio, atividades terapêuticas, momentos de reflexão e lazer.',
      bullets: [
        'Quartos confortáveis',
        'Refeitório',
        'Piscina',
        'Capela',
        'Áreas de convivência',
        'Espaços para atividades e eventos',
      ],
    },
    {
      eyebrow: 'Atendimento 24 horas',
      title: 'Remoção e atendimento em todo o Brasil',
      icon: 'ambulance',
      text: 'Disponibilizamos serviço de remoção 24 horas para auxiliar famílias que necessitam de apoio no encaminhamento para tratamento. O atendimento pode ser realizado com veículo descaracterizado ou ambulância, conforme a necessidade de cada caso.',
    },
    {
      eyebrow: 'Família',
      title: 'Apoio às famílias',
      icon: 'users',
      text: 'Sabemos que a recuperação envolve toda a família. Por isso, buscamos orientar e acolher familiares durante o processo, fortalecendo a rede de apoio necessária para uma recuperação mais sólida e duradoura.',
    },
  ],
};
