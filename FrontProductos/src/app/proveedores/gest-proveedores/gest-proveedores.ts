import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProveedorService, Proveedor } from '../../Services/proveedores.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gest-proveedores',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './gest-proveedores.html',
  styleUrl: './gest-proveedores.css',
})
export class GestProveedores implements OnInit {
  proveedorId: number;
  esEdicion: boolean = false;

  frmProveedor = new FormGroup({
    p1empresa: new FormControl('', Validators.required),
    p1nombrecontacto: new FormControl('', Validators.required),
    p1telefono: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    p1email: new FormControl('', [Validators.required, Validators.email]),
  });

  constructor(
    private proveedorService: ProveedorService,
    private navegacion: Router,
    private parametros: ActivatedRoute
  ) {
    this.proveedorId = 0;
  }

  ngOnInit() {
    this.parametros.params.subscribe((parametros) => {
      this.proveedorId = parametros['id'];

      if (this.proveedorId) {
        this.esEdicion = true;
        this.proveedorService.uno(this.proveedorId).subscribe({
          next: (response) => {
            const data = response.proveedor;
            this.frmProveedor.patchValue({
              p1empresa: data.p1empresa,
              p1nombrecontacto: data.p1nombrecontacto,
              p1telefono: data.p1telefono,
              p1email: data.p1email,
            });
          },
          error: (error) => {
            alert("Error al cargar el proveedor: " + error.message);
            this.navegacion.navigate(['/proveedores']);
          }
        });
      }
    });
  }

  guardarProveedor() {
    if (this.frmProveedor.invalid) {
      alert("Complete todos los campos correctamente.");
      return;
    }

    const proveedorData = this.frmProveedor.value as Proveedor;

    if (this.proveedorId && this.proveedorId !== 0) {
      this.proveedorService.actualizar(this.proveedorId, proveedorData).subscribe({
        next: () => {
          alert("Proveedor actualizado con éxito");
          this.navegacion.navigate(['/proveedores']);
        },
        error: (error) => alert("Error al actualizar: " + error.message)
      });
    } else {
      this.proveedorService.insertar(proveedorData).subscribe({
        next: () => {
          alert("Proveedor guardado con éxito");
          this.navegacion.navigate(['/proveedores']);
        },
        error: (error) => alert("Error al guardar, datos repetidos o fallo del sistema")
      });
    }
  }

  salir() {
    this.navegacion.navigate(['/proveedores']);
  }
}