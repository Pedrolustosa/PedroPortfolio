import { Component, ChangeDetectionStrategy } from '@angular/core';

import { HeroSection } from './hero/hero';
import { AboutSection } from './about/about';
import { SkillsSection } from './skills/skills';
import { ProjectsSection } from './projects/projects';
import { ExperienceSection } from './experience/experience';
import { JourneySection } from './journey/journey';
import { EducationSection } from './education/education';
import { CertificationsSection } from './certifications/certifications';
import { ContactSection } from './contact/contact';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home',
  imports: [
    HeroSection,
    AboutSection,
    SkillsSection,
    ProjectsSection,
    ExperienceSection,
    JourneySection,
    EducationSection,
    CertificationsSection,
    ContactSection,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage {}
