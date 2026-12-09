import type { LocalizedContent } from '../../i18n/types';
import { trajectoryContent as base, type TrajectoryContent } from '../trajectory';

const pt: TrajectoryContent = base['pt-BR'];
const en: TrajectoryContent = base.en;
const [ptCoordinator, ptFrontend, ptSalesforce] = pt.experiences;
const [enCoordinator, enFrontend, enSalesforce] = en.experiences;
const [, ptCoordinate, ptConnect] = pt.capabilities;
const [, enCoordinate, enConnect] = en.capabilities;

export const trajectoryDev: LocalizedContent<TrajectoryContent> = {
  'pt-BR': {
    ...pt,
    copy: {
      ...pt.copy,
      heroEyebrow: 'Front-end · produto · liderança',
      heroDescription:
        'Comecei no técnico em Informática, passei por suporte e desenvolvimento em Salesforce, virei front-end e hoje coordeno um time de inovação sem me afastar do código. Também criei meu próprio produto, o Lil Mascot. É essa mistura que levo para um time: programar, perguntar e explicar.',
      experienceTitleFirst: 'Do suporte ao código,',
      experienceTitleSecond: 'e do código à liderança.',
      experienceDescription:
        'Passei por atendimento, desenvolvimento e coordenação. Cada etapa me ensinou a olhar o mesmo produto de um lugar diferente.',
    },
    experiences: [
      {
        date: 'SET/2026 · ATUAL',
        title: ['Fundadora e desenvolvedora'],
        company: 'Lil Mascot',
        location: 'Produto próprio',
        descriptions: [
          'Criei um mascote flutuante de desktop que ajuda pessoas neurodivergentes ou com dificuldade de foco e constância a começar tarefas, mostrando um próximo passo por vez, sem cobrança.',
          'Levei o produto do conceito à distribuição, com 8 versões publicadas em 5 semanas, atualização automática e lançamento comercial previsto para janeiro de 2027.',
        ],
        tags: ['React', 'TypeScript', 'Electron', 'Supabase'],
      },
      {
        ...ptCoordinator,
        descriptions: [
          'Coordeno uma equipe de oito pessoas (desenvolvimento, IA, UX/UI e infraestrutura), com três produtos em produção. Continuo perto do código: participo das decisões de arquitetura, conduzo revisões de código e acompanho testes e implantação.',
          'Estruturei o uso de IA no desenvolvimento, com especificação antes do código, contexto documentado para os agentes e validação humana.',
          'Também converso direto com clientes e apresento os produtos em eventos de tecnologia.',
        ],
        tags: ['Liderança técnica', 'Revisão de código', 'Arquitetura', 'IA no desenvolvimento'],
      },
      {
        ...ptFrontend,
        descriptions: [
          'Desenvolvi interfaces com React, Next.js, TypeScript, Tailwind CSS e shadcn/ui para web, mobile, totens de autoatendimento, TVs e tablets. Implementei e evoluí o design system dos produtos.',
          'Prototipei e implementei front-ends para aplicações de IA com poucas referências de mercado, como detecção de EPI, análise de sentimentos e reconhecimento facial para lojas.',
          'Desenvolvi por inteiro o site institucional Mold IA X em Next.js, com layout responsivo e SEO.',
        ],
        tags: ['React · Next.js', 'TypeScript', 'Design system', 'Acessibilidade'],
      },
      ptSalesforce,
    ],
    capabilities: [
      {
        title: ['Construir'],
        emphasis: 'interfaces.',
        description:
          'Levo requisitos e protótipos até a interface publicada, com componentes reutilizáveis, acessibilidade e atenção a cada formato de tela.',
        tools: 'React · Next.js · TypeScript · Tailwind CSS · Figma',
        proof:
          'Desenvolvi por inteiro o site Mold IA X em Next.js e implementei o design system dos produtos da Moldsoft.',
      },
      ptCoordinate,
      ptConnect,
    ],
  },
  en: {
    ...en,
    copy: {
      ...en.copy,
      heroEyebrow: 'Front-end · product · leadership',
      heroDescription:
        'I started out in a technical IT programme, worked in Salesforce support and development, became a front-end developer and now coordinate an innovation team while staying close to the code. I also created my own product, Lil Mascot. That mix is what I bring to a team: coding, asking and explaining.',
      experienceTitleFirst: 'From support to code,',
      experienceTitleSecond: 'and from code to leadership.',
      experienceDescription:
        'I have worked in support, development and coordination. Each stage taught me to look at the same product from a different place.',
    },
    experiences: [
      {
        date: 'SEP 2026 · PRESENT',
        title: ['Founder and developer'],
        company: 'Lil Mascot',
        location: 'My own product',
        descriptions: [
          'I created a floating desktop mascot that helps people who are neurodivergent or struggle with focus and consistency get started on tasks, showing one next step at a time, with no pressure.',
          'I took the product from concept to distribution, with 8 releases in 5 weeks, automatic updates and a commercial launch planned for January 2027.',
        ],
        tags: ['React', 'TypeScript', 'Electron', 'Supabase'],
      },
      {
        ...enCoordinator,
        descriptions: [
          'I coordinate a team of eight (development, AI, UX/UI and infrastructure), with three products in production. I stay close to the code: I take part in architecture decisions, run code reviews and oversee testing and deployment.',
          'I structured the team’s use of AI in development, with specs before code, documented context for coding agents and human validation.',
          'I also talk directly with clients and present the products at technology events.',
        ],
        tags: ['Technical leadership', 'Code review', 'Architecture', 'AI-assisted development'],
      },
      {
        ...enFrontend,
        descriptions: [
          'I built interfaces with React, Next.js, TypeScript, Tailwind CSS and shadcn/ui for web, mobile, self-service kiosks, TVs and tablets. I implemented and evolved the products’ design system.',
          'I prototyped and implemented front ends for AI applications with few market references, including PPE detection, sentiment analysis and facial recognition for retail stores.',
          'I built the entire Mold IA X corporate website in Next.js, with a responsive layout and SEO.',
        ],
        tags: ['React · Next.js', 'TypeScript', 'Design system', 'Accessibility'],
      },
      enSalesforce,
    ],
    capabilities: [
      {
        title: ['Build'],
        emphasis: 'interfaces.',
        description:
          'I take requirements and prototypes through to a published interface, with reusable components, accessibility and care for each screen format.',
        tools: 'React · Next.js · TypeScript · Tailwind CSS · Figma',
        proof:
          'I built the entire Mold IA X website in Next.js and implemented the design system for Moldsoft’s products.',
      },
      enCoordinate,
      enConnect,
    ],
  },
};
