import {Injectable, signal} from '@angular/core';
import {KeyCap, KeySet, BaseKeySet} from './key-cap';
import {Languages, Localization} from './localization';

const DEFAULT_LANGUAGE: Languages = 'en';

@Injectable({
  providedIn: 'root',
})
export class KeyboardService {
  private _languageSignal = signal<Languages>(DEFAULT_LANGUAGE);

  // signal holding a cloned KeySet instance (immutable replacement on changes)
  private readonly _keysSignal = signal<KeySet>(this.cloneKeySet(BaseKeySet));

  public readonly keys = this._keysSignal.asReadonly();
  public readonly language = this._languageSignal.asReadonly();

  constructor() {
    // Initialize keys from the current language explicitly (method-driven updates)
    this.updateLanguage(this._languageSignal());
  }

  public changeLanguage(lang: Languages) {
    // no-op when language unchanged
    if (this._languageSignal() === lang) {
      return;
    }
    if (!lang) {
      console.warn(
        `KeyboardService: Unknown language "${lang}". Falling back to ${DEFAULT_LANGUAGE}.`,
      );
      this.updateLanguage(DEFAULT_LANGUAGE);
      return;
    }

    this._languageSignal.set(lang);
    // apply update synchronously so callers observe the new keys immediately
    this.updateLanguage(lang);
  }

  private cloneKeySet(src: KeySet): KeySet {
    const cloneRow = (row: KeyCap[]) =>
      row.map(k => new KeyCap(k.id, k.displayName(), k.unitWidth, k.group, k.state()));

    return {
      R1: cloneRow(src.R1),
      R2: cloneRow(src.R2),
      R3: cloneRow(src.R3),
      R4: cloneRow(src.R4),
      R5: cloneRow(src.R5),
    };
  }

  private updateLanguage(language: Languages): void {
    const loc: {id: string; displayName: string}[] = Localization[language];

    if (!Array.isArray(loc)) {
      throw new Error(`Unknown language: ${language}`);
    }

    const newKeySet = this.cloneKeySet(this._keysSignal());

    for (const value of loc) {
      for (const row of Object.values(newKeySet)) {
        const keyCap = row.find((kc: {id: string}) => kc.id === value.id);
        if (keyCap) {
          keyCap.setDisplayName(value.displayName);
          break;
        }
      }
    }

    this._keysSignal.set(newKeySet);
  }
}
