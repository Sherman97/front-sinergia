import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DeliveryLocationsService } from '../../services/delivery-locations.service';
import { DeliveryLocation } from '../../models/delivery-location.model';
import { TableLazyLoadEvent } from 'primeng/table';


@Component({
  selector: 'app-delivery-locations-list',
  templateUrl: './delivery-locations-list.component.html'
})
export class DeliveryLocationsListComponent implements OnInit {

  rows = 10;
  loading = false; records: DeliveryLocation[] = []; total = 0;

  constructor(
    private service: DeliveryLocationsService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() { this.fetch(); }


  fetch(event?: TableLazyLoadEvent) {
    this.loading = true;
    const page = event?.first != null && event?.rows ? (event.first / event.rows) + 1 : 1;
    const per_page = event?.rows ?? this.rows;

    this.service.getAll({ page, per_page }).subscribe({
      next: (res) => { this.records = res.data; this.total = res.total; this.loading = false; },
      error: () => this.loading = false
    });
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
