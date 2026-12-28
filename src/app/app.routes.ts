import { ActivatedRouteSnapshot, Routes } from '@angular/router';

import { findProjectBySlug } from '@core/data/projects.data';
import { NOT_FOUND_TITLE, SITE_TITLE, projectPageTitle } from '@core/site';
import { projectExists } from './features/projects/project-case/project-exists.guard';

const projectTitle = (route: ActivatedRouteSnapshot): string => {
  const project = findProjectBySlug(route.paramMap.get('slug'));
  return project ? projectPageTitle(project.title) : SITE_TITLE;
};

export const routes: Routes = [
  {
    path: '',
    title: SITE_TITLE,
    loadComponent: () => import('./features/home/home').then((m) => m.HomePage),
  },
  {
    path: 'projects/:slug',
    title: projectTitle,
    canMatch: [projectExists],
    loadComponent: () =>
      import('./features/projects/project-case/project-case').then((m) => m.ProjectCasePage),
  },
  {
    path: '**',
    title: NOT_FOUND_TITLE,
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
