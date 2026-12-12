import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { readHeaderOffsetPx } from '@core/layout/header-offset';
import { HashLinkNavigation } from '@core/navigation/hash-link-navigation';
import { BackToTop } from '@shared/components/back-to-top/back-to-top';
import { Footer } from '@shared/components/footer/footer';
import { Navbar } from '@shared/components/navbar/navbar';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, BackToTop, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    '(document:click)': 'hashLinkNavigation.routeHashLinkClick($event)',
  },
})
export class App {
  protected readonly hashLinkNavigation = inject(HashLinkNavigation);

  constructor() {
    const document = inject(DOCUMENT);
    inject(ViewportScroller).setOffset(() => [0, readHeaderOffsetPx(document)]);
  }
}
