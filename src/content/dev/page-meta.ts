import type { LocalizedContent } from '../../i18n/types';
import { pageMeta as base, type SiteMeta } from '../page-meta';

export const pageMetaDev: LocalizedContent<SiteMeta> = {
  'pt-BR': {
    jobTitle: 'Desenvolvedora front-end',
    home: {
      title: 'Beatriz Vidal | Desenvolvedora front-end de produto',
      description:
        'Sou Beatriz Vidal, desenvolvedora front-end com foco em produto. Trabalho com React, Next.js e TypeScript e também coordeno um time técnico. Conheça meu trabalho.',
      socialTitle: 'Beatriz Vidal | Desenvolvedora front-end de produto',
      socialDescription:
        'Faço front-end ouvindo quem vai usar. React, Next.js e TypeScript, com experiência em gestão de time e contato com clientes.',
      socialImage: '/assets/share-home-dev.png',
      socialImageAlt: 'Beatriz Vidal. Faço front-end ouvindo quem vai usar.',
    },
    trajectory: {
      ...base['pt-BR'].trajectory,
      title: 'Trajetória de Beatriz Vidal | Front-end, produto e liderança',
      description:
        'Do suporte ao front-end e à coordenação de um time: a trajetória de Beatriz Vidal, desenvolvedora front-end e criadora do Lil Mascot.',
      socialTitle: 'Trajetória de Beatriz Vidal | Front-end, produto e liderança',
      socialDescription:
        'Do suporte ao front-end e à coordenação de um time: conheça minha experiência.',
    },
  },
  en: {
    jobTitle: 'Front-end developer',
    home: {
      title: 'Beatriz Vidal | Product-minded Front-end Developer',
      description:
        'I’m Beatriz Vidal, a product-minded front-end developer. I work with React, Next.js and TypeScript, and I also coordinate a technical team. Explore my work.',
      socialTitle: 'Beatriz Vidal | Product-minded Front-end Developer',
      socialDescription:
        'I build front ends by listening to the people who use them. React, Next.js and TypeScript, plus experience leading a team and working with clients.',
      socialImage: '/assets/share-home-dev-en.png',
      socialImageAlt: 'Beatriz Vidal. I build front ends by listening to the people who use them.',
    },
    trajectory: {
      ...base.en.trajectory,
      title: 'Beatriz Vidal’s Career | Front-end, Product and Leadership',
      description:
        'From user support to front-end development and team coordination: the career of Beatriz Vidal, front-end developer and creator of Lil Mascot.',
      socialTitle: 'Beatriz Vidal’s Career | Front-end, Product and Leadership',
      socialDescription:
        'From user support to front-end development and team coordination: explore my experience.',
    },
  },
};
