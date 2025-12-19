import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EntradaService, Entrada } from '../Services/entradas.services';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-entradas',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './entradas.html',
  styleUrl: './entradas.css',
})
export class Entradas implements OnInit {
  listadoEntradas: Entrada[] = [];

  constructor(
    private entradaService: EntradaService,
    private navegacion: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.obtenerTodos();
  }

  obtenerTodos() {
    this.entradaService.todos().subscribe({
      next: (lista) => {
        this.listadoEntradas = lista.entradas;
        this.cdr.detectChanges();
      },
      error: (error) => alert('Error al cargar historial: ' + error.message)
    });
  }

  nuevaEntrada() {
    this.navegacion.navigate(['/entradas/nueva']);
  }
}