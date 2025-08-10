import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ClientsService } from '../../services/clients.service';
import { Client } from '../../models/client.model';
import { ClientTypesService, ClientType } from '../../services/client-types.service';
import { GeoScopesService, GeoScope } from '../../services/geo-scopes.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-clients-form',
  templateUrl: './clients-form.component.html'
})
export class ClientsFormComponent implements OnInit {
  id: number | null = null;
  loading = false;

  clientTypes: ClientType[] = [];
  geoScopes: GeoScope[] = [];

  // nonNullable para evitar null-only en typed forms
  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    address: ['', Validators.required],
    client_type_id: [0, Validators.required],
    geo_scope_id: [0, Validators.required]
  });

  get isEdit() { return !!this.id; }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: ClientsService,
    private typesSvc: ClientTypesService,
    private scopesSvc: GeoScopesService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    const raw = this.route.snapshot.paramMap.get('id');
    this.id = raw ? +raw : null;

    // cargar catálogos
    this.typesSvc.getAll().subscribe({ next: r => this.clientTypes = r });
    this.scopesSvc.getAll().subscribe({ next: r => this.geoScopes = r });

    if (this.id) {
      this.loading = true;
      this.service.getById(this.id).subscribe({
        next: (data: Client) => { this.form.patchValue(data); this.loading = false; },
        error: () => { this.loading = false; }
      });
    }
  }

  save() {
    if (this.form.invalid) return;
    this.loading = true;

    const payload = this.form.getRawValue() as Partial<Client>;
    const req$ = this.isEdit
      ? this.service.update(this.id!, payload)
      : this.service.create(payload);

    req$.subscribe({
      next: () => {
        this.msg.add({ severity: 'success', summary: 'Guardado' });
        this.router.navigate(['/clients']);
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
    // Mapea las claves del backend (snake_case) a controles del form con el mismo nombre
    Object.entries(errors).forEach(([key, messages]) => {
      const ctl = this.form.get(key);
      if (ctl) ctl.setErrors({ server: messages.join(' ') });
    });
  }
}
