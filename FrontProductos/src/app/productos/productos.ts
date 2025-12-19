import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductoService, Producto } from '../Services/productos.services';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  listadoProductos: Producto[] = [];

  constructor(
    private productoService: ProductoService,
    private navegacion: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.obtenerTodos();
  }

  obtenerTodos() {
    this.productoService.todos().subscribe({
      next: (lista) => {
        this.listadoProductos = lista.productos;
        this.cdr.detectChanges();
      },
      error: (error) => alert('Error al cargar productos: ' + error.message)
    });
  }

  nuevoProducto() {
    this.navegacion.navigate(['/productos/nuevo']);
  }

  editarProducto(id: number) {
    this.navegacion.navigate([`/productos/editar/${id}`]);
  }

  eliminar(id: number) {
    if (confirm('¿Desea desactivar este producto? Se mantendrá guardado en la BD.')) {
      this.productoService.desactivar(id).subscribe({
        next: () => {
          alert('Producto desactivado.');
          this.obtenerTodos();
        },
        error: (error) => alert('Error: ' + error.message)
      });
    }
  }

  retirarStock(id: number) {
    const cantidad = prompt("Ingrese la cantidad a retirar:");
    if (cantidad && !isNaN(Number(cantidad))) {
      this.productoService.retiro(id, Number(cantidad)).subscribe({
        next: (res) => {
          alert(res.message);
          this.obtenerTodos();
        },
        error: (error) => alert(error.error?.message || error.message)
      });
    }
  }
}