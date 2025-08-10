import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product.model';

import { HttpErrorResponse } from '@angular/common/http';
import { ProductType, ProductTypesService } from '../../services/product-types.service';
import { TransportType, TransportTypesService } from '../../services/transportTypes.service';

@Component({
  selector: 'app-products-form',
  templateUrl: './products-form.component.html'
})
export class ProductsFormComponent implements OnInit {
  id: number | null = null;
  loading = false;

  productTypes: ProductType[] = [];
  transportTypes: TransportType[] = [];

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    product_type_id: [0, Validators.required],
    transport_type_ids: this.fb.nonNullable.control<number[]>([], Validators.required)
  });

  get isEdit() { return !!this.id; }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: ProductsService,
    private typesSvc: ProductTypesService,
    private transportsSvc: TransportTypesService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    const raw = this.route.snapshot.paramMap.get('id');
    this.id = raw ? +raw : null;

    this.typesSvc.getAll().subscribe({ next: r => (this.productTypes = r) });
    this.transportsSvc.getAll().subscribe({ next: r => (this.transportTypes = r) });

    if (this.id) {
      this.loading = true;
      this.service.getById(this.id).subscribe({
        next: (data: Product) => { this.form.patchValue(data); this.loading = false; },
        error: () => (this.loading = false)
      });
    }
  }

  save() {
    if (this.form.invalid) return;
    this.loading = true;

    const payload = this.form.getRawValue() as Partial<Product>;
    const req$ = this.isEdit
      ? this.service.update(this.id!, payload)
      : this.service.create(payload);

    req$.subscribe({
      next: () => {
        this.msg.add({ severity: 'success', summary: 'Guardado' });
        this.router.navigate(['/products']);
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
