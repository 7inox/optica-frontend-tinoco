import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({selector:'app-layout',standalone:true,imports:[RouterLink,RouterLinkActive],template:`
  <header class="topbar"><div class="brand"><span class="brand-mark">VC</span><div><strong>Óptica Visión Clara</strong><small>Trujillo · Catálogo de monturas</small></div></div>
  <nav aria-label="Menú principal"><a routerLink="/monturas" routerLinkActive="selected" [routerLinkActiveOptions]="{exact:true}">Monturas</a><a routerLink="/monturas/nuevo" routerLinkActive="selected">Nueva montura</a></nav></header>
  <main><ng-content /></main><footer>Óptica Visión Clara · Gestión del catálogo</footer>`})
export class Layout {}
