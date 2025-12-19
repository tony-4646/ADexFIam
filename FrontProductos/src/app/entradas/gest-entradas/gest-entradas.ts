import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EntradaService, Entrada } from '../../Services/entradas.services';
import { ProductoService } from '../../Services/productos.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gest-entradas',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './gest-entradas.html',
  styleUrl: './gest-entradas.css',
})
export class GestEntradas implements OnInit {
  listaProductos: any[] = [];

  frmEntrada = new FormGroup({
    p2id: new FormControl('', Validators.required),
    ecantidad: new FormControl(1, [Validators.required, Validators.min(1)]),
    eobservaciones: new FormControl(''),
  });

  constructor(
    private entradaService: EntradaService,
    private productoService: ProductoService,
    private navegacion: Router
  ) {}

  ngOnInit() {
    this.productoService.todos().subscribe(res => this.listaProductos = res.productos);
  }

  guardarEntrada() {
    if (this.frmEntrada.invalid) return;

    const formValue = this.frmEntrada.value;
    const entradaData: Entrada = {
      p2id: Number(formValue.p2id),
      ecantidad: formValue.ecantidad || 1,
      eobservaciones: formValue.eobservaciones || '',
    };
    this.entradaService.insertar(entradaData).subscribe({
      next: () => {
        alert("Entrada registrada con éxito. El stock se ha actualizado.");
        this.navegacion.navigate(['/entradas']);
      },
      error: (error) => {
        alert("Error al registrar: " + (error.error?.error || error.message));
      }
    });
  }

  salir() {
    this.navegacion.navigate(['/entradas']);
  }
}