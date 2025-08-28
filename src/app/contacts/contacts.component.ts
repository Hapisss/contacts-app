import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ContactsService, Contact } from './contacts.service';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './contacts.component.html',
})
export class ContactsComponent implements OnInit {
  contacts: Contact[] = [];
  error = '';
  form;

  selected: Contact | null = null; // for detail
  editing: Contact | null = null;  // for edit


  constructor(private fb: FormBuilder, private svc: ContactsService) {
    this.form = this.fb.nonNullable.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit(): void { this.fetch(); }

  fetch() {
    this.error = '';
    this.svc.list().subscribe({
      next: v => this.contacts = v,
      error: e => this.error = e.message,
    });
  }

  add() {
    if (this.form.invalid) return;
    this.svc.create(this.form.value).subscribe({
      next: created => {
        this.contacts.push(created);
        this.form.reset();
      },
      error: e => this.error = e.message,
    });
  }

  delete(id?: number) {
    if (!id) return;
    this.svc.remove(id).subscribe({
      next: () => this.contacts = this.contacts.filter(c => c.id !== id),
      error: e => this.error = e.message,
    });
  }

  startEdit(c: Contact) {
    this.editing = c;
    this.form.setValue({
      name: c.name,
      phone: c.phone,
      email: c.email,
    });
  }

  showDetail(id: number) {
    this.error = '';
    this.svc.detail(id).subscribe({
      next: (c) => this.selected = c,
      error: (e) => this.error = e.message,
    });
  }

  cancelEdit() {
    this.editing = null;
    this.form.reset();
  }

  update() {
    if (!this.editing || this.form.invalid) return;

    this.svc.update(this.editing.id!, this.form.value).subscribe({
      next: updated => {
        const idx = this.contacts.findIndex(x => x.id === updated.id);
        if (idx > -1) this.contacts[idx] = updated;
        this.cancelEdit();
      },
      error: e => this.error = e.message,
    });
  }

}

