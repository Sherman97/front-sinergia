import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { DeliveryLocationsService } from '../../services/delivery-locations.service';
import { DeliveryLocation } from '../../models/delivery-location.model';

import { GeoScopesService, GeoScope } from '../../../clients/services/geo-scopes.service';

import { HttpErrorResponse } from '@angular/common/http';
import { TransportType, TransportTypesService } from 'src/app/features/products/services/transportTypes.service';

@Component({
  selector: 'app-delivery-locations-form',
  templateUrl: './delivery-locations-form.component.html'
})
export class DeliveryLocationsFormComponent implements OnInit {
  id: number | null = null;
  loading = false;

  geoScopes: GeoScope[] = [];
  transportTypes: TransportType[] = [];

  // ✅ typed + nonNullable
  form = this.fb.nonNullable.group({
    name: [''],
    location: ['', Validators.required],
    geo_scope_id: [0, Validators.required],
    transport_type_id: [0, Validators.required],
    capacity: [0, [Validators.required, Validators.min(1)]]
  });

  get isEdit() { return !!this.id; }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: DeliveryLocationsService,
    private scopesSvc: GeoScopesService,
    private transportSvc: TransportTypesService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    const raw = this.route.snapshot.paramMap.get('id');
    this.id = raw ? +raw : null;

    // cargar catálogos
    this.scopesSvc.getAll().subscribe({ next: (r) => (this.geoScopes = r) });
    this.transportSvc.getAll().subscribe({ next: (r) => (this.transportTypes = r) });

    if (this.id) {
      this.loading = true;
      this.service.getById(this.id).subscribe({
        next: (data: DeliveryLocation) => { this.form.patchValue(data); this.loading = false; },
        error: () => (this.loading = false)
      });
    }
  }

  save() {
    if (this.form.invalid) return;
    this.loading = true;

    const payload = this.form.getRawValue() as Partial<DeliveryLocation>;
    const req$ = this.isEdit
      ? this.service.update(this.id!, payload)
      : this.service.create(payload);

    req$.subscribe({
      next: () => {
        this.msg.add({ severity: 'success', summary: 'Guardado' });
        this.router.navigate(['/delivery-locations']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        if (err.status === 422 && err.error?.errors) {
          this.applyServerErrors(err.error.errors);
          this.msg.add({ severity: 'warn', summary: err.error.message ?? 'Revisa el formulario' });
        } else {
          this.msg.add({ severity: 'error', summary: 'Error al guardar' });
        }
      }
    });
  }

  private applyServerErrors(errors: Record<string, string[]>) {
    Object.entries(errors).forEach(([key, messages]) => {
      const ctl = this.form.get(key);
      if (ctl) ctl.setErrors({ server: messages.join(' ') });
    });
  }
}
