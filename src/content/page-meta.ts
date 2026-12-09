import type { LocalizedContent } from '../i18n/types';

interface PageMeta {
  title: string;
  description: string;
  socialTitle: string;
  socialDescription: string;
  socialImage: string;
  socialImageAlt: string;
}

export interface SiteMeta {
  jobTitle: string;
  home: PageMeta;
  trajectory: PageMeta;
}

export const pageMeta: LocalizedContent<SiteMeta> = {
  'pt-BR': {
    jobTitle: 'Desenvolvedora e coordenadora de inovação',
    home: {
      title: 'Beatriz Vidal | Produtos digitais e inovação',
      description:
        'Sou Beatriz Vidal. Desenvolvo aplicações, coordeno iniciativas de inovação e transformo desafios reais em produtos digitais. Conheça meu trabalho e vamos conversar.',
      socialTitle: 'Beatriz Vidal | Produtos digitais e inovação',
      socialDescription:
        'Te ajudo a transformar desafios reais em produtos digitais. Conheça meu trabalho em desenvolvimento e inovação e vamos conversar.',
      socialImage: '/assets/share-home.png',
      socialImageAlt: 'Beatriz Vidal. Te ajudo a transformar desafios reais em produtos digitais.',
    },
    trajectory: {
      title: 'Trajetória de Beatriz Vidal | Desenvolvimento e inovação',
      description:
        'Da formação técnica em Informática à coordenação de inovação, conheça a trajetória de Beatriz Vidal em desenvolvimento, produtos digitais e trabalho voluntário.',
      socialTitle: 'Trajetória de Beatriz Vidal | Desenvolvimento e inovação',
      socialDescription:
        'Da formação técnica à coordenação de inovação: conheça minha experiência em desenvolvimento, produtos digitais e trabalho voluntário.',
      socialImage: '/assets/share-trajetoria.png',
      socialImageAlt: 'Trajetória de Beatriz Vidal. Uma trajetória feita de ideias em movimento.',
    },
  },
  en: {
    jobTitle: 'Software developer and innovation coordinator',
    home: {
      title: 'Beatriz Vidal | Digital Products and Innovation',
      description:
        'I’m Beatriz Vidal. I build applications, coordinate innovation initiatives and turn real-world challenges into digital products. Explore my work and get in touch.',
      socialTitle: 'Beatriz Vidal | Digital Products and Innovation',
      socialDescription:
        'I help turn real-world challenges into digital products. Explore my work in software development and innovation, and let’s talk.',
      socialImage: '/assets/share-home.png',
      socialImageAlt: 'Beatriz Vidal helps turn real-world challenges into digital products.',
    },
    trajectory: {
      title: 'Beatriz Vidal’s Career | Software Development and Innovation',
      description:
        'From technical IT education to innovation coordination, explore Beatriz Vidal’s experience in software development, digital products and volunteering.',
      socialTitle: 'Beatriz Vidal’s Career | Software Development and Innovation',
      socialDescription:
        'From technical education to innovation coordination: experience in software development, digital products and volunteering.',
      socialImage: '/assets/share-trajetoria.png',
      socialImageAlt: 'Beatriz Vidal’s career, shaped by ideas in motion.',
    },
  },
};
