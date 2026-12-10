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
        { text: 'Te ajudo' },
        { text: 'a tirar' },
        { text: 'ideia', emphasis: 'serif' },
        { text: 'do papel' },
        { text: 'e trazer' },
        { text: 'pra vida real.', emphasis: 'strong' },
      ],
      accessibleHeadline: 'Te ajudo a tirar ideia do papel e trazer pra vida real.',
      introduction: {
        beforeName: 'Oi, eu sou a ',
        afterName:
          ', desenvolvedora front-end. Trabalho com React, Next.js e TypeScript, e hoje também coordeno um time de oito pessoas na Moldsoft. Por conta própria, criei o Lil Mascot, um mascote que fica na tela do computador e ajuda a começar tarefas.',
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
        { text: 'I help you' },
        { text: 'get' },
        { text: 'ideas', emphasis: 'serif' },
        { text: 'off paper' },
        { text: 'and bring them' },
        { text: 'to life.', emphasis: 'strong' },
      ],
      accessibleHeadline: 'I help you get ideas off paper and bring them to life.',
      introduction: {
        beforeName: 'Hi, I’m ',
        afterName:
          ', a front-end developer. I work with React, Next.js and TypeScript, and I also coordinate a team of eight at Moldsoft. On my own, I created Lil Mascot, a mascot that lives on your computer screen and helps you get started on tasks.',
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
