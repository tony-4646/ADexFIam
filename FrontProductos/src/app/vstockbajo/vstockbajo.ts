import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { VStockBajoService, VStockBajo } from '../Services/vstockbajo.services';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-vstockbajo',
  standalone: true,
  imports: [],
  templateUrl: './vstockbajo.html',
  styleUrl: './vstockbajo.css',
})
export class VStockBajoComponent implements OnInit {
  reporteStock: VStockBajo[] = [];

  constructor(
    private vStockService: VStockBajoService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.obtenerReporte();
  }

  obtenerReporte() {
    this.vStockService.todos().subscribe({
      next: (lista) => {
        this.reporteStock = lista.reporte;
        this.cdr.detectChanges();
      },
      error: (error) => alert('Error en reporte: ' + error.message)
    });
  }

  exportarPDF() {
    const doc = new jsPDF();
    const fechaActual = new Date().toLocaleDateString('es-ES');

    const titulo = 'Reporte de productos con stock crítico';
    doc.setFontSize(16);
    doc.text(titulo, 15, 15);

    doc.setFontSize(10);
    doc.text(`Fecha: ${fechaActual}`, 15, 22);

    const bodyData = this.reporteStock.map((item: VStockBajo) => [
      item.vidproducto,
      item.vproducto,
      item.vstock,
      item.vempresa
    ]);

    (autoTable as any)(doc, {
      startY: 30,
      head: [['ID Prod.', 'Nombre del Producto', 'Stock Actual', 'Proveedor']],
      body: bodyData,
      theme: 'grid',
      styles: { fontSize: 9 },
      headStyles: { fillColor: [220, 53, 69] },
      columnStyles: {
        2: { halign: 'center', fontStyle: 'bold' }
      }
    });

    const nombreArchivo = `Reporte_Stock_Bajo_${fechaActual.replace(/\//g, '-')}.pdf`;
    doc.save(nombreArchivo);
  }
}