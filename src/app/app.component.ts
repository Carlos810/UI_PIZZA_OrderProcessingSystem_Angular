import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ListarClientesComponent} from './components/listar-clientes/listar-clientes.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ListarClientesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ui-pizzas_pedidos';
}
