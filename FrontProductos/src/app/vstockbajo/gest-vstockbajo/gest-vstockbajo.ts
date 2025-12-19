import { Component, OnInit } from '@angular/core';
import { VStockBajoService, VStockBajo } from '../../Services/vstockbajo.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gest-vstockbajo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gest-vstockbajo.html',
  styleUrl: './gest-vstockbajo.css',
})
export class GestVStockBajo implements OnInit {
  reporteStock: VStockBajo[] = [];

  constructor(private vStockService: VStockBajoService) {}

  ngOnInit() {
    this.vStockService.todos().subscribe({
      next: (response) => {
        this.reporteStock = response.reporte;
      },
      error: (error) => alert("Error al cargar reporte: " + error.message)
    });
  }
}