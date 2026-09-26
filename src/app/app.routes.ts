import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/main/main').then((m) => m.Main),
  },
  {
    path: 'main',
    loadComponent: () => import('./components/main/main').then((m) => m.Main),
  },
];
