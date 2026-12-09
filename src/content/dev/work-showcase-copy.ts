import type { LocalizedContent } from '../../i18n/types';
import { workShowcaseCopy as base, type WorkShowcaseCopy } from '../work-showcase-copy';

const pt = base['pt-BR'];
const en = base.en;
const [ptChallenge, ptInterface] = pt.mascot.details;
const [enChallenge, enInterface] = en.mascot.details;

export const workShowcaseDev: LocalizedContent<WorkShowcaseCopy> = {
  'pt-BR': {
    ...pt,
    headingFirst: 'Produtos &',
    headingEmphasis: 'cases.',
    introduction:
      'Primeiro, o produto que é meu. Depois, os que programei ou coordenei na Moldsoft, sempre com a minha parte explicada.',
    mascot: {
      ...pt.mascot,
      status: 'Produto próprio · fundadora e desenvolvedora',
      description: [
        'Um mascote flutuante de desktop que ajuda pessoas neurodivergentes ou com dificuldade de foco e constância a começar tarefas, mostrando um próximo passo por vez, sem cobrança.',
        'Cuido do produto inteiro: conceito, interface, código e distribuição. O lançamento comercial está previsto para janeiro de 2027.',
      ],
      tags: ['React', 'TypeScript', 'Electron', 'Supabase'],
      details: [
        ptChallenge,
        ptInterface,
        {
          heading: 'Por dentro do código',
          description:
            'O código é organizado por funcionalidade, com regras de negócio testadas fora do React e a interface isolada do Node. O site do produto roda no Cloudflare Pages, com Supabase Edge Function, validação de origem e limite de ações.',
        },
        {
          heading: 'Evolução com feedback',
          description:
            'Foram 8 versões publicadas em 5 semanas, com atualização automática. Depois de ouvir quem testou, criei uma versão menor do mascote para telas de notebook.',
        },
      ],
    },
  },
  en: {
    ...en,
    headingFirst: 'Products &',
    headingEmphasis: 'case studies.',
    introduction:
      'First, the product that is mine. Then the ones I built or coordinated at Moldsoft, always with my part explained.',
    mascot: {
      ...en.mascot,
      status: 'My own product · founder and developer',
      description: [
        'A floating desktop mascot that helps people who are neurodivergent or struggle with focus and consistency get started on tasks, showing one next step at a time, with no pressure.',
        'I take care of the whole product: concept, interface, code and distribution. The commercial launch is planned for January 2027.',
      ],
      tags: ['React', 'TypeScript', 'Electron', 'Supabase'],
      details: [
        enChallenge,
        enInterface,
        {
          heading: 'Inside the code',
          description:
            'The code is organised by feature, with business rules tested outside React and the interface isolated from Node. The product website runs on Cloudflare Pages with a Supabase Edge Function, origin validation and per-action limits.',
        },
        {
          heading: 'Evolving through feedback',
          description:
            'I shipped 8 releases in 5 weeks, with automatic updates. After listening to testers, I created a smaller version of the mascot for laptop screens.',
        },
      ],
    },
  },
};
