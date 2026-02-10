// src/app/data/projects.data.ts

export interface Project {
  id: number;
  title: string;
  description: string;
  image?: string;      // Thumbnail (.png)
  longImage?: string;  // Case study completo (.png)
  pdfUrl?: string;    // PDF opcional
  tags: string[];
  category: 'design' | 'dev';
  githubUrl?: string; // Link para o repositório
  liveUrl?: string;   // Link para o site no ar
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Sicoob Sisbr Redesign',
    description: 'Transformando complexidade em clareza: um redesign completo do sistema financeiro.',
    image: '/assets/thumb-sisbr.jpg', // <--- Ajustado para .png
    longImage: '/assets/sisbr-full.png', // <--- Ajustado para .png
    pdfUrl: '/assets/sisbr.pdf',
    tags: ['Figma', 'UX Research', 'Complex Systems'],
    category: 'design',
    featured: true
  },
  {
    id: 2,
    title: 'Redesign SHV',
    description: 'Centralizando a Experiência do Cliente B2B/B2C',
    image: '/assets/thumb-SHV.jpg',
    longImage: '/assets/shv-redesign.jpg',
    pdfUrl: '/assets/shv.pdf',
    tags: ['Figma', 'UX Research', 'ProductDesign', 'Complex Systems'],
    category: 'design',
    featured: true
  },
   {
    id: 3,
    title: 'Fazgame',
    description: 'Gamificando a Educação Brasileira',
    image: '/assets/thumb-fazgame.jpg',
    longImage: '/assets/fazgame-full.jpg',
    pdfUrl: '/assets/fazgame.pdf',
    tags: ['Figma', 'UX Research', 'Redesign', 'Complex Systems'],
    category: 'design'
  },
  {
    id: 4,
    title: 'DR. Raphael Arbues',
    description: 'Criação de site institucional para fisioterapeuta especialista em órtese craniana, desenvolvido com foco em credibilidade profissional, experiência do usuário e comunicação clara com pais e responsáveis. O projeto inclui apresentação dos serviços, informações educativas sobre tratamentos, estrutura responsiva para todos os dispositivos e otimização para mecanismos de busca, visando ampliar a presença digital e facilitar o contato com pacientes.',
    image: '/assets/drraphael-thumbnail.jpg',
    longImage: '/assets/drraphael-fullpage.png',
    tags: ['React', 'Design', 'Typescript', 'Complex Systems'],
    category: 'dev',
    liveUrl: 'https://drraphaelarbues.com.br'

  },
  {
    id: 5,
    title: 'Agência Zentri',
    description: 'Desenvolvimento de site institucional para empresa de Marketing e Tecnologia, com foco em posicionamento estratégico, conversão e experiência do usuário. O projeto foi construído para comunicar a proposta da marca de integrar UX Design, desenvolvimento web e performance em mídia paga, criando uma narrativa moderna e orientada a resultados. A interface prioriza hierarquia visual, microinterações e responsividade, reforçando a autoridade da empresa e facilitando a jornada do usuário desde o primeiro contato até a conversão.',
    image: '/assets/thumb-zentri.jpg',
    longImage: '/assets/zentri.png',
    tags: ['React', 'Design', 'Typescript', 'Complex Systems'],
    githubUrl: 'https://github.com/renancdoc1993/zentri.git',
    liveUrl: 'https://renancdoc1993.github.io/zentri/',
    category: 'dev',



  },
  {
    id: 6,
    title: 'Nexo Saúde',
    description: 'Criação de site institucional para fisioterapeuta especialista em órtese craniana, desenvolvido com foco em credibilidade profissional, experiência do usuário e comunicação clara com pais e responsáveis. O projeto inclui apresentação dos serviços, informações educativas sobre tratamentos, estrutura responsiva para todos os dispositivos e otimização para mecanismos de busca, visando ampliar a presença digital e facilitar o contato com pacientes.',
    image: '/assets/thumb-nexo.jpg',
    longImage: '/assets/nexo-fullpage.png',
    tags: ['React', 'Design', 'Typescript', 'Complex Systems'],
    githubUrl: 'https://github.com/renancdoc1993/nexo-saude.git',
    liveUrl: 'https://renancdoc1993.github.io/nexo-saude/',
    category: 'dev',


  },

];
