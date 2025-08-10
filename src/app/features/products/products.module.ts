import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPrimengModule } from '../../shared/shared-primeng.module';
import { ProductsRoutingModule } from './products-routing.module';
import { ProductsListComponent } from './pages/products-list/products-list.component';
import { ProductsFormComponent } from './pages/products-form/products-form.component';

@NgModule({
  declarations: [ProductsListComponent, ProductsFormComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedPrimengModule,
    ProductsRoutingModule,
  ],
  providers: [
  ]
})
export class ProductsModule {}
