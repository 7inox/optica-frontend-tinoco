import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Montura, MonturaRequest } from '../models/catalogo';
@Injectable({providedIn: 'root'})
export class MonturaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/monturas`;
  listar(lineaId?: number) {
    const params = lineaId ? new HttpParams().set('lineaId', lineaId) : new HttpParams();
    return this.http.get<Montura[]>(this.url, {params});
  }
  obtener(id: number) { return this.http.get<Montura>(`${this.url}/${id}`); }
  registrar(datos: MonturaRequest) { return this.http.post<Montura>(this.url, datos); }
  editar(id: number, datos: MonturaRequest) { return this.http.put<Montura>(`${this.url}/${id}`, datos); }
  baja(id: number) { return this.http.delete<void>(`${this.url}/${id}`); }
  stockBajo(minimo: number) { return this.http.get<Montura[]>(`${this.url}/stock-bajo`, {params: {minimo}}); }
}
