// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { ContactsComponent } from './contacts/contacts.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'contacts', pathMatch: 'full' },
  { path: 'contacts', component: ContactsComponent },
];
