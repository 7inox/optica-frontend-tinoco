import { Routes } from '@angular/router';
export const MONTURAS_ROUTES: Routes = [
  {path:'',loadComponent:()=>import('./lista/montura-lista').then(m=>m.MonturaLista)}
];
