import { Routes } from '@angular/router';

import { Proveedores } from './proveedores/proveedores';
import { Productos } from './productos/productos';
import { Entradas } from './entradas/entradas';
import { VStockBajoComponent } from './vstockbajo/vstockbajo';

import { GestProveedores } from './proveedores/gest-proveedores/gest-proveedores';
import { GestProductos } from './productos/gest-productos/gest-productos';
import { GestEntradas } from './entradas/gest-entradas/gest-entradas';

export const routes: Routes = [
    {
        path: "proveedores",
        component: Proveedores,
        pathMatch: "full"
    },
    {
        path: "proveedores/nuevo",
        component: GestProveedores,
        pathMatch: 'full'
    },
    {
        path: "proveedores/editar/:id",
        component: GestProveedores,
        pathMatch: "full"
    },

    {
        path: "productos",
        component: Productos,
        pathMatch: 'full'
    },
    {
        path: "productos/nuevo",
        component: GestProductos,
        pathMatch: "full"
    },
    {
        path: "productos/editar/:id",
        component: GestProductos,
        pathMatch: 'full'
    },

    {
        path: "entradas",
        component: Entradas,
        pathMatch: 'full'
    },
    {
        path: "entradas/nueva",
        component: GestEntradas,
        pathMatch: "full"
    },

    {
        path: "reportes/stock-bajo",
        component: VStockBajoComponent,
        pathMatch: "full"
    },

    {
        path: "",
        redirectTo: "productos", 
        pathMatch: "full"
    },
    {
        path: "**",
        redirectTo: "productos"
    }
];