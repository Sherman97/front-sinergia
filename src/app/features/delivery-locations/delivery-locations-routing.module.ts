import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeliveryLocationsListComponent } from './pages/delivery-locations-list/delivery-locations-list.component';
import { DeliveryLocationsFormComponent } from './pages/delivery-locations-form/delivery-locations-form.component';

const routes: Routes = [
  { path: '', component: DeliveryLocationsListComponent },
  { path: 'new', component: DeliveryLocationsFormComponent },
  { path: ':id/edit', component: DeliveryLocationsFormComponent },
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class DeliveryLocationsRoutingModule {}
