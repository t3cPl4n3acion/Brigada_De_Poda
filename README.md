# Brigada de Poda - Frontend

Frontend Angular 19 de la aplicacion **Brigada de Poda**.

## Stack

- Angular 19 (standalone components, signals, new control flow)
- Bootstrap 5 + Bootstrap Icons
- SweetAlert2
- SCSS con sistema de diseno basado en variables CSS (tema claro/oscuro)

## Estructura

```
src/
├── app/
│   ├── core/
│   │   ├── config/        # api.config.ts / api.config.prod.ts
│   │   ├── guards/        # auth.guard.ts, admin.guard.ts
│   │   ├── interceptors/  # auth.interceptor.ts
│   │   └── services/      # auth.service.ts, theme.service.ts
│   ├── environments/      # environment.ts / environment.prod.ts
│   ├── features/
│   │   ├── inicio/        # pantalla inicial (protegida por authGuard)
│   │   └── login/         # flujo de login con SuperIdentity
│   │       └── modal/
│   │           ├── token-modal/        # verificacion del codigo OTP
│   │           └── verificacion-modal/ # seleccion de canal
│   └── shared/
│       └── header/        # header con menu de usuario y logout
├── index.html
├── main.ts
├── styles.scss            # sistema de diseno (variables, tema claro/oscuro)
└── web.config             # rewrite de rutas SPA para IIS
```

## Autenticacion (SuperIdentity)

El flujo de login replica el estandar organizacional:

1. `POST /api/auth/login-directo` - login sin OTP (cookie de sesion + `accessToken`).
2. Si no aplica, `POST /api/auth/validar-usuario` obtiene los canales del usuario.
3. `POST /api/auth/enviar-token` envia el codigo OTP al canal seleccionado.
4. `POST /api/auth/verificar-token` valida el codigo y devuelve el `accessToken`.
5. `POST /api/auth/refresh` y `POST /api/auth/silent` mantienen/renuevan la sesion.
6. `POST /api/auth/cerrar-sesion` cierra la sesion.

El `AuthService` manage el token en memoria, la renovacion periodica (buffer de 120 s),
`restoreSession()` al arrancar, permisos (`permisos`) y rol (`rol`).

`environment.auth.enabled` permite desactivar la autenticacion en desarrollo.

## Comandos

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build de produccion en dist/Brigada_De_Poda
npm test
```

## Configuracion

- `src/app/environments/environment.ts`: API local (`http://localhost:5065/api`).
- `src/app/environments/environment.prod.ts`: API de produccion.
- `src/app/core/config/api.config.ts`: `API_BASE_URL` (reemplazado en build de produccion).
