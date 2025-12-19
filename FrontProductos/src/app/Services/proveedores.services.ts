import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Proveedor {
    p1id?: number;
    p1empresa: string;
    p1nombrecontacto: string;
    p1telefono: string;
    p1email: string;
    p1estado?: '1' | '2';
}

@Injectable({
    providedIn: 'root',
})
export class ProveedorService {
    private ruta = 'http://localhost:3000/api/proveedores';

    constructor(private readonly http: HttpClient) { }

    todos(): Observable<any> {
        return this.http.get<any>(this.ruta);
    }

    uno(id: number): Observable<any> {
        return this.http.get<any>(`${this.ruta}/${id}`);
    }

    insertar(proveedor: Omit<Proveedor, 'p1id' | 'p1estado'>): Observable<any> {
        return this.http.post<any>(this.ruta, proveedor);
    }

    actualizar(id: number, proveedor: Omit<Proveedor, 'p1id' | 'p1estado'>): Observable<any> {
        return this.http.put<any>(`${this.ruta}/${id}`, proveedor);
    }

    desactivar(id: number): Observable<any> {
        return this.http.patch<any>(`${this.ruta}/desactivar/${id}`, {});
    }

    activar(id: number): Observable<any> {
        return this.http.patch<any>(`${this.ruta}/activar/${id}`, {});
    }
}