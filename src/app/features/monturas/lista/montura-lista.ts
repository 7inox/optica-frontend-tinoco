import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { LineaService } from '../../../core/services/linea.service';
import { MonturaService } from '../../../core/services/montura.service';
import { Linea, Montura } from '../../../core/models/catalogo';
@Component({selector:'app-montura-lista',standalone:true,imports:[CurrencyPipe,RouterLink,FormsModule],templateUrl:'./montura-lista.html'})
export class MonturaLista implements OnInit {
  private readonly monturasApi=inject(MonturaService);
  private readonly lineasApi=inject(LineaService);
  readonly monturas=signal<Montura[]>([]);
  readonly lineas=signal<Linea[]>([]);
  readonly cargando=signal(false);
  readonly mensaje=signal('');
  readonly error=signal('');
  readonly enviando=signal<number|null>(null);
  lineaId=''; minimo=10; modoStock=false;
  private secuencia=0;
  ngOnInit() {
    this.lineasApi.listar().subscribe({next:c=>this.lineas.set(c),error:()=>this.error.set('No se pudieron cargar las líneas. Comprueba el backend.')});
    this.cargar();
  }
  cargar() {
    const solicitud=++this.secuencia;
    this.cargando.set(true); this.error.set(''); this.mensaje.set('');
    const consulta=this.modoStock ? this.monturasApi.stockBajo(this.minimo) : this.monturasApi.listar(this.lineaId ? Number(this.lineaId) : undefined);
    consulta.subscribe({next:p=>{if(solicitud===this.secuencia){this.monturas.set(p);this.cargando.set(false);}},error:(e:HttpErrorResponse)=>{if(solicitud===this.secuencia){this.error.set(e.error?.mensaje || 'No se pudo cargar la lista. Comprueba el backend.');this.cargando.set(false);}}});
  }
  filtrar() { this.modoStock=false; this.cargar(); }
  verStock() { this.modoStock=true; this.lineaId=''; this.cargar(); }
  darDeBaja(p:Montura) {
    if(!window.confirm(`¿Dar de baja a ${p.modelo}?`)) return;
    this.enviando.set(p.id); this.error.set('');
    this.monturasApi.baja(p.id).subscribe({next:()=>{this.enviando.set(null);this.cargar();this.mensaje.set('Montura dada de baja correctamente.');},error:(e:HttpErrorResponse)=>{this.enviando.set(null);this.error.set(e.error?.mensaje || 'No se pudo dar de baja la montura.');}});
  }
}
