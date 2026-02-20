import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then(m => m.InicioPage)
  },
  {
    path: 'secciones/:seccion',
    loadComponent: () => import('./pages/secciones/secciones.page').then(m => m.SeccionesPage)
  },
  {
    path: 'buscar',
    loadComponent: () => import('./pages/buscar/buscar.page').then(m => m.BuscarPage)
  },
  {
    path: 'detalle/:id',
    loadComponent: () => import('./pages/detalle/detalle.page').then(m => m.DetallePage)
  },
];
