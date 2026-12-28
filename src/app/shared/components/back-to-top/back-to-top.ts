import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

import { throttleToAnimationFrame } from '@core/browser/animation-frame-throttle';
import { HomeNavigation } from '@core/navigation/home-navigation';
import { Icon } from '@shared/icon/icon';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

const VISIBLE_AFTER_SCROLL_PX = 600;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-back-to-top',
  imports: [Icon, TranslatePipe],
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.css',
  host: {
    '(window:scroll)': 'updateVisibilityOnScroll()',
  },
})
export class BackToTop {
  protected readonly isVisible = signal(false);

  private readonly document = inject(DOCUMENT);
  private readonly homeNavigation = inject(HomeNavigation);

  protected readonly updateVisibilityOnScroll = throttleToAnimationFrame(() =>
    this.isVisible.set((this.document.defaultView?.scrollY ?? 0) > VISIBLE_AFTER_SCROLL_PX),
  );

  protected scrollToTop(): void {
    this.homeNavigation.scrollToTop();
    this.returnFocusToPageStart();
  }

  private returnFocusToPageStart(): void {
    this.document.getElementById('main-content')?.focus({ preventScroll: true });
  }
}
