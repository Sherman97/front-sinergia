import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';

import { DeliveriesService } from '../../services/deliveries.service';
import { ClientsService } from '../../../clients/services/clients.service';
import { ProductsService } from '../../../products/services/products.service';
import { DeliveryLocationsService } from '../../../delivery-locations/services/delivery-locations.service';

import { Client } from '../../../clients/models/client.model';
import { Product } from '../../../products/models/product.model';
import { DeliveryLocation } from '../../../delivery-locations/models/delivery-location.model';
import { Delivery } from '../../models/delivery.model';
import { TransportType, TransportTypesService } from 'src/app/features/products/services/transportTypes.service';

@Component({
  selector: 'app-deliveries-form',
  templateUrl: './deliveries-form.component.html'
})
export class DeliveriesFormComponent implements OnInit {
  id: number | null = null;
  loading = false;

  clients: Client[] = [];
  products: Product[] = [];
  locations: DeliveryLocation[] = [];
  transportTypes: TransportType[] = [];

  // 👇 nombres EXACTOS como en el backend
  form = this.fb.nonNullable.group({
    client_id: [0, Validators.required],
    delivery_location_id: [0, Validators.required],
    product_id: [0, Validators.required],
    transport_type_id: [0, Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    unit_price: [0, [Validators.required, Validators.min(0)]],
    status: ['pending', Validators.required],
    estimated_delivery: ['', Validators.required], // YYYY-MM-DD
    guide_number: ['', Validators.required]
  });

  get isEdit() { return !!this.id; }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: DeliveriesService,
    private clientsSvc: ClientsService,
    private productsSvc: ProductsService,
    private locationsSvc: DeliveryLocationsService,
    private transportSvc: TransportTypesService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    const raw = this.route.snapshot.paramMap.get('id');
    this.id = raw ? +raw : null;

    // combos (si tus services devuelven Page<T>, usa .getAllList() o {data})
    this.clientsSvc.getAllList().subscribe(r => this.clients = r);
    this.productsSvc.getAllList().subscribe(r => this.products = r);
    this.locationsSvc.getAllList().subscribe(r => this.locations = r);
    this.transportSvc.getAll().subscribe(r => this.transportTypes = r);

    if (this.id) {
      this.loading = true;
      this.service.getById(this.id).subscribe({
        next: (data: Delivery) => {
          // si el backend devuelve ISO para estimated_delivery, recórtalo a YYYY-MM-DD
          const d = (data as any).estimated_delivery as string | undefined;
          this.form.patchValue({
            ...data as any,
            estimated_delivery: d ? d.slice(0, 10) : ''
          });
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.msg.add({ severity: 'warn', summary: 'Faltan datos', detail: 'Completa los campos requeridos.' });
      return;
    }

    this.loading = true;
    const payload = this.form.getRawValue(); // ya está en snake_case

    const req$ = this.isEdit
      ? this.service.update(this.id!, payload as any)
      : this.service.create(payload as any);

    req$.subscribe({
      next: () => {
        this.msg.add({ severity: 'success', summary: 'Guardado' });
        this.router.navigate(['/deliveries']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        if (err.status === 422 && err.error?.errors) {
          // pinta errores del backend debajo del control correspondiente
          Object.entries(err.error.errors).forEach(([k, msgs]: any) => {
            this.form.get(k)?.setErrors({ server: (msgs as string[]).join(' ') });
          });
          this.msg.add({ severity: 'warn', summary: err.error.message ?? 'Revisa el formulario' });
        } else {
          this.msg.add({ severity: 'error', summary: 'Error al guardar' });
        }
      }
    });
  }
}
