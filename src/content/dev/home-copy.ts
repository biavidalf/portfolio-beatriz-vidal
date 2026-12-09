import type { LocalizedContent } from '../../i18n/types';
import { homeCopy as base, type HomeCopy } from '../home-copy';

const pt = base['pt-BR'];
const en = base.en;

export const homeCopyDev: LocalizedContent<HomeCopy> = {
  'pt-BR': {
    ...pt,
    hero: {
      ...pt.hero,
      eyebrow: 'Front-end · produto · pessoas',
      headline: [
        { text: 'Faço' },
        { text: 'front-end', emphasis: 'serif' },
        { text: 'ouvindo' },
        { text: 'quem', emphasis: 'strong' },
        { text: 'vai', emphasis: 'strong' },
        { text: 'usar.', emphasis: 'strong' },
      ],
      accessibleHeadline: 'Faço front-end ouvindo quem vai usar.',
      introduction: {
        beforeName: 'Sinta-se em casa! Me chamo ',
        afterName:
          ' e sou desenvolvedora front-end com foco em produto. Trabalho com React, Next.js e TypeScript. Também coordeno um time de oito pessoas, e levo para o código o que aprendo com clientes, prazos e gente.',
      },
      role: 'Desenvolvedora front-end / Produto e liderança',
    },
    about: {
      ...pt.about,
      moldsoftDescription: 'Coordenadora de Sistemas · antes, desenvolvedora front-end',
    },
    gallery: {
      ...pt.gallery,
      introduction:
        'Também sou eu quem apresenta o que o time constrói. Nos eventos do setor, explico a parte técnica para quem não é da área, com o produto funcionando na tela.',
    },
  },
  en: {
    ...en,
    hero: {
      ...en.hero,
      eyebrow: 'Front-end · product · people',
      headline: [
        { text: 'I build' },
        { text: 'front ends', emphasis: 'serif' },
        { text: 'by listening' },
        { text: 'to the people' },
        { text: 'who use', emphasis: 'strong' },
        { text: 'them.', emphasis: 'strong' },
      ],
      accessibleHeadline: 'I build front ends by listening to the people who use them.',
      introduction: {
        beforeName: 'Make yourself at home. I’m ',
        afterName:
          ', a front-end developer with a product focus. I work with React, Next.js and TypeScript. I also coordinate a team of eight, and I bring what I learn from clients, deadlines and people into the code.',
      },
      role: 'Front-end developer / Product and leadership',
    },
    about: {
      ...en.about,
      moldsoftDescription: 'Systems Coordinator · previously front-end developer',
    },
    gallery: {
      ...en.gallery,
      introduction:
        'I am also the one presenting what the team builds. At industry events, I explain the technical side to people outside the field, with the product running on screen.',
    },
  },
};
