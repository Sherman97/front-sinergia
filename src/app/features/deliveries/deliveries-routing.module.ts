import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeliveriesListComponent } from './pages/deliveries-list/deliveries-list.component';
import { DeliveriesFormComponent } from './pages/deliveries-form/deliveries-form.component';
const routes: Routes = [
  { path: '', component: DeliveriesListComponent },
  { path: 'new', component: DeliveriesFormComponent },
  { path: ':id/edit', component: DeliveriesFormComponent },
];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class DeliveriesRoutingModule {}
