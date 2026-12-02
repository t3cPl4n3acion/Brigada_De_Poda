import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';

type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private static readonly STORAGE_KEY = 'brigada-de-poda-theme';

  private readonly document = inject(DOCUMENT);
  private readonly modeSignal = signal<ThemeMode>(this.getInitialMode());

  readonly mode = this.modeSignal.asReadonly();
  readonly isDark = computed(() => this.mode() === 'dark');

  constructor() {
    this.applyMode(this.mode());
  }

  toggle(): void {
    this.setMode(this.isDark() ? 'light' : 'dark');
  }

  setMode(mode: ThemeMode): void {
    this.modeSignal.set(mode);
    this.applyMode(mode);
    this.persistMode(mode);
  }

  private getInitialMode(): ThemeMode {
    const storedMode = this.getStoredMode();
    if (storedMode) return storedMode;

    const currentTheme = this.document.documentElement.dataset['theme'];
    return currentTheme === 'dark' ? 'dark' : 'light';
  }

  private getStoredMode(): ThemeMode | null {
    try {
      const value = this.document.defaultView?.localStorage.getItem(ThemeService.STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  private persistMode(mode: ThemeMode): void {
    try {
      this.document.defaultView?.localStorage.setItem(ThemeService.STORAGE_KEY, mode);
    } catch {
    }
  }

  private applyMode(mode: ThemeMode): void {
    const root = this.document.documentElement;
    root.dataset['theme'] = mode;
    root.dataset['bsTheme'] = mode;
  }
}
