// src/app/contacts/contacts.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Contact {
  id?: number;
  name: string;
  phone: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactsService {
  private base = `http://localhost:3000/contacts`;

  constructor(private http: HttpClient) { }

  list(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.base);
  }

  detail(id: number) {
    return this.http.get<Contact>(`/api/contacts/${id}`);
  }


  create(contact: Partial<Contact>): Observable<Contact> {
    return this.http.post<Contact>(this.base, contact);
  }

  update(id: number, dto: Partial<Contact>) {
    return this.http.put<Contact>(`/api/contacts/${id}`, dto);
  }


  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
