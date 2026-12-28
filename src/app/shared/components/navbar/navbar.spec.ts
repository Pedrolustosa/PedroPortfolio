import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Navbar } from './navbar';

describe('Navbar mobile menu', () => {
  let fixture: ComponentFixture<Navbar>;
  let menuToggle: HTMLButtonElement;

  const mobileMenu = () => fixture.nativeElement.querySelector('#mobile-navigation');

  const pressEscape = () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });

    fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    menuToggle = fixture.nativeElement.querySelector('.menu-toggle');
    vi.spyOn(menuToggle, 'focus').mockReturnValue(undefined);
  });

  it('closes on Escape and returns focus to the toggle button', () => {
    menuToggle.click();
    fixture.detectChanges();
    expect(mobileMenu()).not.toBeNull();

    pressEscape();
    expect(mobileMenu()).toBeNull();
    expect(menuToggle.focus).toHaveBeenCalledTimes(1);
  });

  it('leaves focus alone on Escape when already closed', () => {
    pressEscape();
    expect(menuToggle.focus).not.toHaveBeenCalled();
  });
});
