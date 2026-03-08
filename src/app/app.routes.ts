import { Routes } from '@angular/router';
import { PedidosComponent } from './pages/pedidos/pedidos.component';
import { CocinaComponent } from './pages/cocina/cocina.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { ClientesComponent } from './pages/clientes/clientes.component';

export const routes: Routes = [
{ path: '', redirectTo: '/clientes', pathMatch: 'full' },
{path:'clientes', component:ClientesComponent},
{path:'pedidos',component: PedidosComponent},
{path:'cocina',component:CocinaComponent},
{path:'productos',component:ProductosComponent}

];
