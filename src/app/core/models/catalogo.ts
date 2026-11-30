export type Material = 'METAL' | 'ACETATO' | 'TITANIO' | 'TR90';
export interface Linea { id: number; nombre: string; }
export interface MonturaRequest { codigo: string; modelo: string; material: Material; precio: number; stock: number; lineaId: number; }
export interface Montura extends MonturaRequest { id: number; lineaNombre: string; activo: boolean; }
export interface ApiError { timestamp: string; status: number; mensaje: string; ruta: string; campos: Record<string,string> | null; }
