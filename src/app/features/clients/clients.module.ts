import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedPrimengModule } from '../../shared/shared-primeng.module';
import { ClientsRoutingModule } from './clients-routing.module';
import { ClientsListComponent } from './pages/clients-list/clients-list.component';
import { ClientsFormComponent } from './pages/clients-form/clients-form.component';



@NgModule({
  declarations: [ClientsListComponent, ClientsFormComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedPrimengModule,
    ClientsRoutingModule,
  ],
  providers: [

  ],
})
export class ClientsModule {}
