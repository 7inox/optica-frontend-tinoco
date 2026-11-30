import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Linea } from '../models/catalogo';
@Injectable({providedIn: 'root'})
export class LineaService {
  private readonly http = inject(HttpClient);
  listar() { return this.http.get<Linea[]>(`${environment.apiUrl}/lineas`); }
}
