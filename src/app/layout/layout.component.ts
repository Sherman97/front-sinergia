import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'pi pi-home', routerLink: ['/dashboard'] },
    { label: 'Clientes', icon: 'pi pi-users', routerLink: ['/clients'] },
    { label: 'Productos', icon: 'pi pi-box', routerLink: ['/products'] },
    { label: 'Ubicaciones', icon: 'pi pi-map-marker', routerLink: ['/delivery-locations'] },
    { label: 'Entregas', icon: 'pi pi-send', routerLink: ['/deliveries'] }
  ];
  topItems: MenuItem[] = [
    { label: 'Perfil', icon: 'pi pi-user' },
    { label: 'Salir', icon: 'pi pi-sign-out', command: () => {/* TODO: logout */} }
  ];
}
