/**
 * Único ponto em que o site escolhe entre os perfis `gestao` e `dev`.
 * Os textos de gestão são a base; `dev/` sobrescreve só o que muda.
 */
import { PORTFOLIO_PROFILE } from 'astro:env/server';
import { homeCopy as homeCopyGestao } from './home-copy';
import { pageMeta as pageMetaGestao } from './page-meta';
import { trajectoryContent as trajectoryGestao } from './trajectory';
import { workMethodCopy as workMethodGestao } from './work-method';
import { workShowcaseCopy as workShowcaseGestao } from './work-showcase-copy';
import { homeCopyDev } from './dev/home-copy';
import { pageMetaDev } from './dev/page-meta';
import { trajectoryDev } from './dev/trajectory';
import { workMethodDev } from './dev/work-method';
import { workShowcaseDev } from './dev/work-showcase-copy';

function byProfile<T>(gestao: T, dev: T): T {
  return PORTFOLIO_PROFILE === 'dev' ? dev : gestao;
}

export const homeCopy = byProfile(homeCopyGestao, homeCopyDev);
export const pageMeta = byProfile(pageMetaGestao, pageMetaDev);
export const trajectoryContent = byProfile(trajectoryGestao, trajectoryDev);
export const workMethodCopy = byProfile(workMethodGestao, workMethodDev);
export const workShowcaseCopy = byProfile(workShowcaseGestao, workShowcaseDev);

/** A primeira aba é a que abre selecionada. */
export const workTabs = byProfile<('cases' | 'produtos')[]>(
  ['cases', 'produtos'],
  ['produtos', 'cases'],
);
