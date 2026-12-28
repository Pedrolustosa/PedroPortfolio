import { PartialMatchRouteSnapshot, Route, UrlSegment } from '@angular/router';

import { PROJECTS } from '@core/data/projects.data';
import { projectExists } from './project-exists.guard';

describe('projectExists', () => {
  const matchSlug = (slug: string) =>
    projectExists(
      {} as Route,
      [new UrlSegment('projects', {}), new UrlSegment(slug, {})],
      {} as PartialMatchRouteSnapshot,
    );

  it('matches a known project slug', () => {
    const [project] = PROJECTS;

    expect(matchSlug(project!.slug)).toBeTrue();
  });

  it('does not match unknown slugs', () => {
    expect(matchSlug('does-not-exist')).toBeFalse();
  });
});
