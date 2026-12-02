import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  get userInitials(): string {
    return this.authService.getUserInitials();
  }

  get userName(): string {
    const payload = this.authService.decodeToken();
    return String(payload?.['nombre'] ?? payload?.['name'] ?? 'Usuario');
  }

  logout(): void {
    this.authService.cerrarSesion(true);
    this.router.navigate([environment.auth.loginRoute]);
  }
}
