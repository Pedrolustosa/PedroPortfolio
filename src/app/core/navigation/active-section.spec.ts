import { Component, ChangeDetectionStrategy, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { ActiveSection } from './active-section';

@Component({ changeDetection: ChangeDetectionStrategy.OnPush, template: '' })
class EmptyPage {}

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe('ActiveSection', () => {
  let activeSection: ActiveSection;
  let page: HTMLElement;

  const addSection = (id: string, topPx: number) => {
    const section = document.createElement('section');
    section.id = id;
    vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({ top: topPx } as DOMRect);
    page.append(section);
  };

  const scroll = async () => {
    activeSection.updateOnScroll();
    await nextFrame();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([{ path: '**', component: EmptyPage }]),
      ],
    });

    page = document.createElement('main');
    document.body.append(page);
    activeSection = TestBed.inject(ActiveSection);
  });

  afterEach(() => page.remove());

  it('follows the last section scrolled past the header', async () => {
    addSection('home', -900);
    addSection('about', 100);
    addSection('skills', 700);

    await scroll();

    expect(activeSection.id()).toBe('about');
  });

  it('falls back to the first section at the top of the page', async () => {
    addSection('home', 300);

    await scroll();

    expect(activeSection.id()).toBe('home');
  });

  it('keeps the projects section on case study pages while scrolling', async () => {
    await TestBed.inject(Router).navigateByUrl('/projects/identityhub');
    await scroll();

    expect(activeSection.id()).toBe('projects');
  });

  it('highlights nothing on other pages', async () => {
    await TestBed.inject(Router).navigateByUrl('/does-not-exist');

    expect(activeSection.id()).toBe('');
  });
});
