import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Client } from '../../models/client.model';
import { ClientsService } from '../../services/clients.service';
import { TableLazyLoadEvent } from 'primeng/table';

@Component({
  selector: 'app-clients-list',
  templateUrl: './clients-list.component.html',
})
export class ClientsListComponent implements OnInit {
  loading = false;
  records: Client[] = [];
  total = 0;
  rows = 10;

  constructor(
    private clients: ClientsService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.fetch();
  }

  fetch(event?: TableLazyLoadEvent) {
    this.loading = true;
    const page =
      event?.first != null && event?.rows ? event.first / event.rows + 1 : 1;
    const per_page = event?.rows ?? this.rows;

    this.clients.getAll({ page, per_page }).subscribe({
      next: (res) => {
        this.records = res.data; // 👈 array
        this.total = res.total;
        this.loading = false;
      },
      error: () => (this.loading = false),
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
        this.clients.remove(id).subscribe({
          next: () => { this.msg.add({severity:'success', summary:'Eliminado'}); this.fetch(); },
          error: () => this.msg.add({severity:'error', summary:'No se pudo eliminar'})
        });
      }
    });
  }


}
