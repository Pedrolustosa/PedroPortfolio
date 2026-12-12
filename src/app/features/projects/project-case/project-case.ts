import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { findProjectBySlug } from '@core/data/projects.data';
import { SeoService } from '@core/seo/seo.service';
import { projectPageTitle } from '@core/site';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-project-case',
  imports: [RouterLink, TranslatePipe, LocalizePipe],
  templateUrl: './project-case.html',
  styleUrl: './project-case.css',
})
export class ProjectCasePage {
  readonly slug = input.required<string>();

  protected readonly project = computed(() => findProjectBySlug(this.slug()));

  private readonly seo = inject(SeoService);

  constructor() {
    effect((onCleanup) => {
      const project = this.project();

      if (!project) {
        return;
      }

      this.seo.describePage({
        title: projectPageTitle(project.title),
        description: project.caseStudy.summary,
        socialDescription: project.caseStudy.summary,
      });

      onCleanup(() => this.seo.resetPage());
    });
  }
}
