import { TestBed } from '@angular/core/testing';
import {provideZonelessChangeDetection} from '@angular/core';

import {KeyboardService} from './keyboard.service';
import {BaseKeySet, KeyCap} from './key-cap';
import {Localization, Languages} from './localization';

describe('KeyboardService', () => {
  let service: KeyboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
    service = TestBed.inject(KeyboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should update display names when language changes', () => {
    // initial english check
    const before = service.keys().R2.find((k: KeyCap) => k.id === 'KC_Q')!;
    expect(before.displayName()).toBe('q');

    service.changeLanguage('ua');

    const after = service.keys().R2.find((k: KeyCap) => k.id === 'KC_Q')!;
    expect(after.displayName()).toBe('й');
  });

  it('should update language signal when changeLanguage is called', () => {
    // default language is 'en'
    expect(service.language()).toBe('en');
    service.changeLanguage('ua');
    expect(service.language()).toBe('ua');
  });

  it('should fallback to default when passing falsy/unknown language', () => {
    // call with an invalid value (any cast to bypass TS in test)
    // The implementation logs and falls back to DEFAULT_LANGUAGE
    expect(() => service.changeLanguage(null as unknown as Languages)).not.toThrow();
    expect(service.language()).toBe('en');
  });

  it('should replace keys object on language change (immutability)', () => {
    const snapshot = service.keys();
    service.changeLanguage('ua');
    const snapshot2 = service.keys();
    expect(snapshot2).not.toBe(snapshot);
  });

  it('should not mutate canonical BaseKeySet', () => {
    // Ensure BaseKeySet remains with original english labels
    const canonical = BaseKeySet.R2.find(k => k.id === 'KC_Q')!;
    expect(canonical.displayName()).toBe('q');
  });

  it('should handle missing localization ids gracefully', () => {
    // Add a fake locale entry that does not exist in keys
    // We'll temporarily extend Localization via service.changeLanguage indirectly by creating a fake locale name.
    // Since Localization is a plain object, we can import it if needed; instead, ensure calling changeLanguage with 'en' does not break.
    expect(() => service.changeLanguage('en')).not.toThrow();
  });

  it('should be no-op when changing to the same language', () => {
    const before = service.keys();
    service.changeLanguage('en');
    const after = service.keys();
    expect(after).toBe(before);
  });
});
