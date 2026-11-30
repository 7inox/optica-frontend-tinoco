import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { LineaService } from '../../../core/services/linea.service';
import { MonturaService } from '../../../core/services/montura.service';
import { Linea, Material, MonturaRequest, ApiError } from '../../../core/models/catalogo';
@Component({selector:'app-montura-formulario',standalone:true,imports:[ReactiveFormsModule,RouterLink],templateUrl:'./montura-formulario.html'})
export class MonturaFormulario implements OnInit {
  private readonly fb=inject(FormBuilder);
  private readonly ruta=inject(ActivatedRoute);
  private readonly router=inject(Router);
  private readonly monturas=inject(MonturaService);
  private readonly lineasApi=inject(LineaService);
  readonly lineas=signal<Linea[]>([]);
  readonly cargando=signal(true);
  readonly enviando=signal(false);
  readonly error=signal('');
  readonly errorCarga=signal(false);
  readonly camposBackend=signal<Record<string,string>>({});
  readonly materiales:Material[]=['METAL','ACETATO','TITANIO','TR90'];
  id:number|null=null;
  readonly form=this.fb.group({
    codigo:['',[Validators.required,Validators.pattern(/\S/),Validators.maxLength(15)]],
    modelo:['',[Validators.required,Validators.pattern(/\S/),Validators.maxLength(100)]],
    material:['' as Material|'',Validators.required],
    precio:[null as number|null,[Validators.required,Validators.min(0.01),Validators.max(99999999.99),Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
    stock:[null as number|null,[Validators.required,Validators.min(0),Validators.max(2147483647),Validators.pattern(/^\d+$/)]],
    lineaId:[null as number|null,Validators.required]
  });
  ngOnInit() {
    const parametro=this.ruta.snapshot.paramMap.get('id');
    if(parametro!==null){this.id=Number(parametro);if(!Number.isInteger(this.id)||this.id<=0){this.error.set('El identificador no es válido.');this.errorCarga.set(true);this.cargando.set(false);return;}}
    this.lineasApi.listar().subscribe({next:cs=>{
      this.lineas.set(cs);
      if(this.id!==null){this.monturas.obtener(this.id).subscribe({next:p=>{this.form.patchValue(p);this.cargando.set(false);},error:e=>this.falloCarga(e)});}
      else this.cargando.set(false);
    },error:e=>this.falloCarga(e)});
    this.form.valueChanges.subscribe(()=>{this.camposBackend.set({});this.error.set('');});
  }
  private falloCarga(e:HttpErrorResponse){this.cargando.set(false);this.errorCarga.set(true);this.error.set(e.error?.mensaje || 'No se pudo cargar el formulario. Comprueba el backend.');}
  mensajeCampo(campo:string):string {
    const servidor=this.camposBackend()[campo];if(servidor)return servidor;
    const c:AbstractControl|null=this.form.get(campo);
    if(!c || !c.touched || !c.errors)return '';
    if(c.hasError('required'))return 'Este campo es obligatorio.';
    if(c.hasError('maxlength'))return `Máximo ${c.getError('maxlength').requiredLength} caracteres.`;
    if(c.hasError('min'))return campo==='precio' ? 'El precio debe ser mayor que 0.' : 'El stock no puede ser negativo.';
    if(c.hasError('max'))return 'El valor supera el máximo permitido.';
    if(c.hasError('pattern'))return campo==='stock' ? 'Ingresa un número entero.' : campo==='precio' ? 'Usa un precio con hasta dos decimales.' : 'El campo no puede contener solo espacios.';
    return 'Revisa este campo.';
  }
  guardar(){
    if(this.enviando())return;
    this.form.markAllAsTouched();if(this.form.invalid || this.errorCarga())return;
    this.enviando.set(true);this.error.set('');this.camposBackend.set({});
    const datos=this.form.getRawValue() as MonturaRequest;
    const solicitud=this.id===null ? this.monturas.registrar(datos) : this.monturas.editar(this.id,datos);
    solicitud.subscribe({next:()=>{this.enviando.set(false);void this.router.navigate(['/monturas']);},error:(e:HttpErrorResponse)=>{
      this.enviando.set(false);
      const cuerpo=e.error as Partial<ApiError>;
      this.error.set(cuerpo?.mensaje || 'No se pudo guardar. Comprueba la conexión e intenta nuevamente.');
      if(e.status===400 && cuerpo?.campos)this.camposBackend.set(cuerpo.campos);
    }});
  }
}
