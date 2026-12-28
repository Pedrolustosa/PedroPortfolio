import {
  EnvironmentInjector,
  provideZonelessChangeDetection,
  runInInjectionContext,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  PartialMatchRouteSnapshot,
  Route,
  Router,
  UrlSegment,
  UrlTree,
  provideRouter,
} from '@angular/router';

import { PROJECTS } from '@core/data/projects.data';
import { projectExists } from './project-exists.guard';

describe('projectExists', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
  });

  const matchSlug = (slug: string) =>
    runInInjectionContext(TestBed.inject(EnvironmentInjector), () =>
      projectExists(
        {} as Route,
        [new UrlSegment('projects', {}), new UrlSegment(slug, {})],
        {} as PartialMatchRouteSnapshot,
      ),
    );

  it('matches a known project slug', () => {
    const [project] = PROJECTS;

    expect(matchSlug(project!.slug)).toBeTrue();
  });

  it('redirects unknown slugs to the projects section', () => {
    const result = matchSlug('does-not-exist');

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/#projects');
  });
});
