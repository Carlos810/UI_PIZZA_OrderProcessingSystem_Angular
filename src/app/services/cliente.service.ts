import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { mClientes } from '../models/mClientes';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private readonly apiUrl = 'http://localhost:8089/api/v1/cliente/list';

  constructor(private http: HttpClient) { }

  obtenerfixtures(): Observable<mClientes[]> {
    return this.http.get<mClientes[]>(this.apiUrl);
  }
}
