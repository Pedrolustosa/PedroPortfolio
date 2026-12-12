import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

import { findProjectBySlug } from '@core/data/projects.data';
import { HOME_PATH } from '@core/navigation/url-path';

export const projectExists: CanMatchFn = (_route, segments) => {
  const slug = segments.at(-1)?.path;

  return findProjectBySlug(slug)
    ? true
    : inject(Router).createUrlTree([HOME_PATH], { fragment: 'projects' });
};
