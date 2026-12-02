import { Component, inject } from '@angular/core';

import { AuthService } from '../../core/services/auth.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss',
})
export class InicioComponent {
  private readonly authService = inject(AuthService);

  protected readonly appName = environment.appName;
  protected readonly tagline = environment.tagline;

  get userName(): string {
    const payload = this.authService.decodeToken();
    return String(payload?.['nombre'] ?? payload?.['name'] ?? 'Usuario');
  }

  get userRole(): string {
    return this.authService.getUserRole();
  }
}
