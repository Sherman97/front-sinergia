import { Component, OnInit } from '@angular/core';
import { TableLazyLoadEvent } from 'primeng/table';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DeliveriesService } from '../../services/deliveries.service';
import { Delivery } from '../../models/delivery.model';

@Component({
  selector: 'app-deliveries-list',
  templateUrl: './deliveries-list.component.html'
})
export class DeliveriesListComponent implements OnInit {
  loading = false;
  rows = 10;
  total = 0;
  records: Delivery[] = [];

  constructor(
    private service: DeliveriesService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() { this.fetch(); }

   fetch(event?: TableLazyLoadEvent) {
    this.loading = true;
    const page = event?.first != null && event?.rows ? (event.first / event.rows) + 1 : 1;
    const per_page = event?.rows ?? this.rows;

    this.service.getAll({ page, per_page }).subscribe({
      next: (res) => {
        this.records = res.data;
        this.total   = res.total;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  estado(row: Delivery) {
    return (row as any).delivered_at ? 'delivered' : 'pending';
  }

  remove(id: number) {
    this.confirm.confirm({
      header: 'Confirmación',
      message: '¿Eliminar este cliente?',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.service.remove(id).subscribe({
          next: () => { this.msg.add({severity:'success', summary:'Eliminado'}); this.fetch(); },
          error: () => this.msg.add({severity:'error', summary:'No se pudo eliminar'})
        });
      }
    });
  }


}
