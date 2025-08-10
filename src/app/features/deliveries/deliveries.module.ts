import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPrimengModule } from '../../shared/shared-primeng.module';
import { DeliveriesRoutingModule } from './deliveries-routing.module';
import { DeliveriesListComponent } from './pages/deliveries-list/deliveries-list.component';
import { DeliveriesFormComponent } from './pages/deliveries-form/deliveries-form.component';
import { MessageService, ConfirmationService } from 'primeng/api';

@NgModule({
  declarations: [DeliveriesListComponent, DeliveriesFormComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedPrimengModule,
    DeliveriesRoutingModule,
  ],
  providers: [MessageService, ConfirmationService]
})
export class DeliveriesModule {}
