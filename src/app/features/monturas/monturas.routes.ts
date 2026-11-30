import { Routes } from '@angular/router';
export const MONTURAS_ROUTES: Routes = [
  {path:'',loadComponent:()=>import('./lista/montura-lista').then(m=>m.MonturaLista)},
  {path:'nuevo',loadComponent:()=>import('./formulario/montura-formulario').then(m=>m.MonturaFormulario)},
  {path:':id/editar',loadComponent:()=>import('./formulario/montura-formulario').then(m=>m.MonturaFormulario)}
];
