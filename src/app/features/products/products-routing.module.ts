import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsListComponent } from './pages/products-list/products-list.component';
import { ProductsFormComponent } from './pages/products-form/products-form.component';
const routes: Routes = [
  { path: '', component: ProductsListComponent },
  { path: 'new', component: ProductsFormComponent },
  { path: ':id/edit', component: ProductsFormComponent }
];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class ProductsRoutingModule {}
