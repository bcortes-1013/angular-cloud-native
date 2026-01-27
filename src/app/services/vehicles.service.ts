import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle';


export interface ApiResponse<T> {
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class VehiclesService {

  private readonly apiUrl = `https://pcgixkdrg2.execute-api.us-east-1.amazonaws.com/vehiculos`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Vehicle[]> {
    // Cambiamos el tipo del get a la estructura real (ApiResponse<Vehicle[]>)
    return this.http.get<ApiResponse<Vehicle[]>>(this.apiUrl).pipe(
      // Usamos map para "sacar" solo la parte 'data' que es el array debido a la estructura de la respuesta
      map(response => response.data) // response.data es Vehicle
    );
  }

  getById(id: number): Observable<Vehicle> {
    return this.http.get<ApiResponse<Vehicle>>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data) 
    );
  }

  create(data: Omit<Vehicle, 'id'>): Observable<Vehicle> {
    return this.http.post<ApiResponse<Vehicle>>(this.apiUrl, data).pipe(
      map(response => response.data)
    );
  }

  update(id: number, data: Partial<Vehicle>): Observable<Vehicle> {
    return this.http.put<ApiResponse<Vehicle>>(`${this.apiUrl}/${id}`, data).pipe(
      map(response => response.data)
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`).pipe(
      map(() => undefined)
    );
  }
}
