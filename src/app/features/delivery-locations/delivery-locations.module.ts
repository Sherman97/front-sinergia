import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPrimengModule } from '../../shared/shared-primeng.module';
import { DeliveryLocationsRoutingModule } from './delivery-locations-routing.module';
import { DeliveryLocationsListComponent } from './pages/delivery-locations-list/delivery-locations-list.component';
import { DeliveryLocationsFormComponent } from './pages/delivery-locations-form/delivery-locations-form.component';


@NgModule({
  declarations: [
    DeliveryLocationsListComponent,
    DeliveryLocationsFormComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedPrimengModule,
    DeliveryLocationsRoutingModule,
  ],
  providers: [

  ]

})
export class DeliveryLocationsModule {}
