import { Component, ChangeDetectionStrategy } from '@angular/core';

import { CONTACT_LINKS } from '@core/data/contact.data';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { Icon } from '@shared/icon/icon';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-contact',
  imports: [ScrollRevealDirective, Icon, TranslatePipe, LocalizePipe],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactSection {
  protected readonly contactLinks = CONTACT_LINKS;
}
