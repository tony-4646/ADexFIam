import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductoService, Producto } from '../../Services/productos.services';
import { ProveedorService } from '../../Services/proveedores.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gest-productos',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './gest-productos.html',
  styleUrl: './gest-productos.css',
})
export class GestProductos implements OnInit {
  productoId: number;
  esEdicion: boolean = false;
  listaProveedores: any[] = [];

  frmProducto = new FormGroup({
    p2nombreproducto: new FormControl('', Validators.required),
    p2descripcion: new FormControl(''),
    p2preciounitario: new FormControl(0, [Validators.required, Validators.min(0)]),
    p2stock: new FormControl(0), 
    p1id: new FormControl('', Validators.required),
  });

  constructor(
    private productoService: ProductoService,
    private proveedorService: ProveedorService,
    private navegacion: Router,
    private parametros: ActivatedRoute
  ) {
    this.productoId = 0;
  }

  ngOnInit() {
    this.proveedorService.todos().subscribe(res => this.listaProveedores = res.proveedores);

    this.parametros.params.subscribe((parametros) => {
      this.productoId = parametros['id'];
      if (this.productoId) {
        this.esEdicion = true;
        this.productoService.uno(this.productoId).subscribe({
          next: (response) => {
            const data = response.producto;
            this.frmProducto.patchValue({
              p2nombreproducto: data.p2nombreproducto,
              p2descripcion: data.p2descripcion,
              p2preciounitario: data.p2preciounitario,
              p1id: data.p1id
            });
          },
          error: (error) => {
            alert("Error al cargar producto: " + error.message);
            this.salir();
          }
        });
      }
    });
  }

  guardarProducto() {
    if (this.frmProducto.invalid) return;

    const formValue = this.frmProducto.value;
    const productoData = {...formValue, p1id: formValue.p1id ? Number(formValue.p1id) : null
    } as Producto;

    if (this.esEdicion) {
      this.productoService.actualizar(this.productoId, productoData).subscribe({
        next: () => {
          alert("Producto actualizado");
          this.salir();
        },
        error: (err) => alert(err.message)
      });
    } else {
      this.productoService.insertar(productoData).subscribe({
        next: () => {
          alert("Producto creado");
          this.salir();
        },
        error: (err) => alert(err.message)
      });
    }
  }

  salir() {
    this.navegacion.navigate(['/productos']);
  }
}