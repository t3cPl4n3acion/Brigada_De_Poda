export const environment = {
  production: false,
  auth: {
    enabled: true,
    loginRoute: '/login',
    homeRoute: '/inicio',
    permissionsClaim: 'permisos',
  },
  apis: {
    backend: 'http://localhost:5065/api',
  },
  appName: 'Brigada de Poda',
  tagline: 'Gestion de brigadas de poda',
};
