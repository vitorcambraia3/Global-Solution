import type { Mentor } from '@/lib/types';

export const userProfile = {
  name: 'João Profissional',
  email: 'joao.profissional@email.com',
  skills: ['React', 'Node.js', 'UI/UX Design', 'TypeScript'],
  careerGoals: 'Tornar-se um líder técnico em uma startup de tecnologia focada em produtos inovadores.',
  progress: 60,
};

export const mentors: Mentor[] = [
  {
    id: 1,
    name: 'Ana TechLead',
    title: 'Principal Engineer @ InnovateCo',
    skills: ['React', 'TypeScript', 'Liderança', 'Arquitetura de Software', 'Micro-serviços'],
    experience: '10 anos como Tech Lead em startups de alto crescimento, especialista em escalar times e produtos.',
    interests: ['Inteligência Artificial', 'Clean Code', 'Desenvolvimento de Lideranças'],
    avatarId: 'mentor-avatar-1',
  },
  {
    id: 2,
    name: 'Carlos Gestor',
    title: 'Diretor de Produto @ Future Inc.',
    skills: ['Gestão de Produtos', 'Liderança de Times', 'Estratégia de Negócios', 'Metodologias Ágeis'],
    experience: '15 anos de experiência em gestão, com foco em transformar ideias em produtos de sucesso no mercado B2B.',
    interests: ['Inovação Disruptiva', 'Modelos de Negócio', 'SaaS'],
    avatarId: 'mentor-avatar-2',
  },
  {
    id: 3,
    name: 'Sofia Verde',
    title: 'Especialista em ESG @ SustentaMundo',
    skills: ['Sustentabilidade', 'Impacto Social', 'Relatórios ESG', 'Economia Circular'],
    experience: 'Especialista em ajudar empresas a integrarem práticas sustentáveis em suas operações e estratégias de negócio.',
    interests: ['ODS', 'Finanças Verdes', 'Inovação Social'],
    avatarId: 'mentor-avatar-3',
  },
  {
    id: 4,
    name: 'Bruno Dev',
    title: 'Engenheiro de IA @ Datalake',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Processamento de Linguagem Natural'],
    experience: 'Desenvolvedor focado em criar e implementar modelos de IA para resolver problemas complexos de negócio.',
    interests: ['Deep Learning', 'Ética em IA', 'Visão Computacional'],
    avatarId: 'mentor-avatar-4',
  },
];

export const learningPaths = [
  {
    id: 1,
    title: 'Tecnologia & IA',
    icon: 'Cpu',
    progress: 75,
    description: 'Acelere sua carreira na vanguarda da tecnologia e inteligência artificial.'
  },
  {
    id: 2,
    title: 'Liderança & Gestão',
    icon: 'Users',
    progress: 40,
    description: 'Desenvolva as competências para liderar equipes e projetos de alto impacto.'
  },
  {
    id: 3,
    title: 'Sustentabilidade & Impacto',
    icon: 'Leaf',
    progress: 15,
    description: 'Torne-se um agente de mudança em um mundo que precisa de soluções sustentáveis.'
  }
];

export const achievements = [
  { id: 1, title: 'Primeiro Match', icon: 'Award', date: '20/05/2024' },
  { id: 2, title: 'Trilha Iniciada', icon: 'Star', date: '21/05/2024' },
  { id: 3, title: 'Mestre do React', icon: 'Trophy', date: '28/05/2024' },
  { id: 4, title: '5 Conexões', icon: 'BadgeCheck', date: '02/06/2024' },
  { id: 5, title: 'Líder em Treinamento', icon: 'Shield', date: '10/06/2024' },
];
