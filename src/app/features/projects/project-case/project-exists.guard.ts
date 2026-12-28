import { CanMatchFn } from '@angular/router';

import { findProjectBySlug } from '@core/data/projects.data';

export const projectExists: CanMatchFn = (_route, segments) =>
  findProjectBySlug(segments.at(-1)?.path) !== undefined;
