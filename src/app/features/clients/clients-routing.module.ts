import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientsListComponent } from './pages/clients-list/clients-list.component';
import { ClientsFormComponent } from './pages/clients-form/clients-form.component';

const routes: Routes = [
  { path: '', component: ClientsListComponent },
  { path: 'new', component: ClientsFormComponent },
  { path: ':id/edit', component: ClientsFormComponent }
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class ClientsRoutingModule {}
