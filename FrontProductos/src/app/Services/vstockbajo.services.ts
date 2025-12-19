import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface VStockBajo {
    vidproducto: number;
    vproducto: string;
    vstock: number;
    vidproveedor: number;
    vempresa: string;
}

@Injectable({
    providedIn: 'root',
})
export class VStockBajoService {
    private ruta = 'http://localhost:3000/api/reportes/stock-bajo';

    constructor(private readonly http: HttpClient) { }

    todos(): Observable<any> {
        return this.http.get<any>(this.ruta);
    }
}