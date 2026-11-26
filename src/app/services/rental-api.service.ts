import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EquipmentResponse, BookingResponse, RentalResource, Location } from '../models/rental.models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RentalApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  equipment() {
    return this.http.get<EquipmentResponse[]>(`${this.baseUrl}/equipment`);
  }

  bookings() {
    return this.http.get<BookingResponse[]>(`${this.baseUrl}/bookings`);
  }

  save(path: RentalResource, id: number | null, body: unknown) {
    const url = `${this.baseUrl}/${path}`;
    return id === null ? this.http.post(url, body) : this.http.put(`${url}/${id}`, body);
  }

  remove(path: RentalResource, id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${path}/${id}`);
  }

  lookup(zip: string) {
    return this.http.get<Location>(`${this.baseUrl}/location/${encodeURIComponent(zip)}`);
  }
}
