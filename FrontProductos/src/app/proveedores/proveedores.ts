import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProveedorService, Proveedor } from '../Services/proveedores.services';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css',
})
export class Proveedores implements OnInit {
  listadoProveedores: Proveedor[] = [];

  constructor(
    private proveedorService: ProveedorService,
    private navegacion: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.obtenerTodos();
  }

  obtenerTodos() {
    this.proveedorService.todos().subscribe({
      next: (lista) => {
        this.listadoProveedores = lista.proveedores;
        this.cdr.detectChanges();
      },
      error: (error) => {
        alert('Error al cargar la lista de proveedores: ' + error.message);
      }
    });
  }

  nuevoProveedor() {
    this.navegacion.navigate(['/proveedores/nuevo']);
  }

  editarProveedor(id: number) {
    this.navegacion.navigate([`/proveedores/editar/${id}`]);
  }

  desactivar(id: number) {
    if (confirm('¿Desea desactivar este proveedor? No se podrán registrar nuevas entradas de sus productos.')) {
      this.proveedorService.desactivar(id).subscribe({
        next: () => {
          alert('Proveedor desactivado correctamente.');
          this.obtenerTodos();
        },
        error: (error) => alert('Error: ' + error.message),
      });
    }
  }

  activar(id: number) {
    if (confirm('¿Desea activar este proveedor nuevamente?')) {
      this.proveedorService.activar(id).subscribe({
        next: () => {
          alert('Proveedor activado correctamente.');
          this.obtenerTodos();
        },
        error: (error) => alert('Error: ' + error.message),
      });
    }
  }
}