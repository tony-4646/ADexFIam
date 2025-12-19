import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Entrada {
    eid?: number;
    p2id: number;
    ecantidad: number;
    efechaentrada?: string;
    eobservaciones: string;
    producto?: string;           
    empresa_proveedor?: string;  
}

@Injectable({
    providedIn: 'root',
})
export class EntradaService {
    private ruta = 'http://localhost:3000/api/entradas';

    constructor(private readonly http: HttpClient) { }

    todos(): Observable<any> {
        return this.http.get<any>(this.ruta);
    }

    insertar(entrada: Omit<Entrada, 'eid' | 'efechaentrada' | 'producto' | 'empresa_proveedor'>): Observable<any> {
        return this.http.post<any>(this.ruta, entrada);
    }
}