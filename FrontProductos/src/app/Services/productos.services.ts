import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Producto {
    p2id?: number;
    p2nombreproducto: string;
    p2descripcion: string;
    p2preciounitario: number;
    p2stock?: number;
    p1id: number;
    p2estado?: '1' | '2';
}

@Injectable({
    providedIn: 'root',
})
export class ProductoService {
    private ruta = 'http://localhost:3000/api/productos';

    constructor(private readonly http: HttpClient) { }

    todos(): Observable<any> {
        return this.http.get<any>(this.ruta);
    }

    uno(id: number): Observable<any> {
        return this.http.get<any>(`${this.ruta}/${id}`);
    }

    insertar(producto: Omit<Producto, 'p2id' | 'p2estado'>): Observable<any> {
        return this.http.post<any>(this.ruta, producto);
    }

    actualizar(id: number, producto: Omit<Producto, 'p2id' | 'p2estado'>): Observable<any> {
        return this.http.put<any>(`${this.ruta}/${id}`, producto);
    }

    desactivar(id: number): Observable<any> {
        return this.http.delete<any>(`${this.ruta}/${id}`);
    }

    retiro(p_id: number, p_cantidad_retirar: number): Observable<any> {
        return this.http.post<any>(`${this.ruta}/retiro`, { p_id, p_cantidad_retirar });
    }
}