import type { LocalizedContent } from '../../i18n/types';
import { workMethodCopy as base, type WorkMethodCopy } from '../work-method';

export const workMethodDev: LocalizedContent<WorkMethodCopy> = {
  'pt-BR': {
    ...base['pt-BR'],
    titleFirst: 'Pergunto antes.',
    titleSecond: 'Programo com contexto.',
    introduction:
      'Uso IA para programar (Claude Code, Cursor e Codex), com regras claras: especificação antes do código, contexto documentado e revisão humana antes de publicar.',
    roleLabel: 'O que eu trago para o time',
    roleTitleFirst: 'Atendi, programei, coordenei.',
    roleTitleSecond: 'Isso aparece no que eu entrego.',
    roleTeaser:
      'Comecei entre o suporte e o desenvolvimento em Salesforce, virei front-end e hoje coordeno uma equipe de oito pessoas, com três produtos em produção.',
    roleDescription:
      'No dia a dia, isso quer dizer levantar as dúvidas de escopo cedo, acompanhar prazos e riscos e explicar decisões técnicas para clientes e diretoria sem complicar. Também conduzo revisões de código, então escrevo pensando em quem vai ler depois.',
    steps: [
      {
        title: 'Entender quem vai usar',
        description:
          'Converso com clientes, design e back-end, levanto requisitos e prototipo no Figma antes de decidir o que construir.',
      },
      {
        title: 'Construir para reaproveitar',
        description:
          'Uso componentes e design system para manter a interface consistente, com atenção a acessibilidade e desempenho. Já fiz telas para web, mobile, totens, TVs e tablets.',
      },
      {
        title: 'Publicar e ouvir de novo',
        description:
          'Passo por revisão de código, homologação e checagem em produção. O retorno de quem usa orienta a próxima versão.',
      },
    ],
  },
  en: {
    ...base.en,
    titleFirst: 'I ask first.',
    titleSecond: 'Then I code with context.',
    introduction:
      'I use AI to code (Claude Code, Cursor and Codex) with clear rules: specs before code, documented context and human review before release.',
    roleLabel: 'What I bring to the team',
    roleTitleFirst: 'Support, code, coordination.',
    roleTitleSecond: 'It all shows in what I deliver.',
    roleTeaser:
      'I started out between Salesforce support and development, became a front-end developer and now coordinate a team of eight, with three products in production.',
    roleDescription:
      'Day to day, that means raising scope questions early, keeping an eye on deadlines and risks, and explaining technical decisions to clients and leadership in plain language. I also run code reviews, so I write with the next reader in mind.',
    steps: [
      {
        title: 'Understand who will use it',
        description:
          'I talk to clients, design and back-end, gather requirements and prototype in Figma before deciding what to build.',
      },
      {
        title: 'Build to reuse',
        description:
          'I use components and a design system to keep interfaces consistent, with attention to accessibility and performance. I have built screens for web, mobile, kiosks, TVs and tablets.',
      },
      {
        title: 'Release and listen again',
        description:
          'My work goes through code review, staging and production checks. Feedback from users guides the next version.',
      },
    ],
  },
};
