import { Routes } from '@angular/router';
export const routes: Routes = [
  {path:'monturas',loadChildren:()=>import('./features/monturas/monturas.routes').then(m=>m.MONTURAS_ROUTES)},
  {path:'',pathMatch:'full',redirectTo:'monturas'},
  {path:'**',redirectTo:'monturas'}
];
