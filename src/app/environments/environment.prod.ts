const apiBaseUrl =
  'https://app.administracionsuper.com/Microservices/PRODUCCION/MS_Brigada_De_Poda';
const apiPrefix = '/api';

export const environment = {
  production: true,
  auth: {
    enabled: true,
    loginRoute: '/login',
    homeRoute: '/inicio',
    permissionsClaim: 'permisos',
  },
  apis: {
    backend: `${apiBaseUrl}${apiPrefix}`,
  },
  appName: 'Brigada de Poda',
  tagline: 'Gestion de brigadas de poda',
};
