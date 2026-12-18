import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';

interface RegistrationModel {
  email: string;
  password: string;
  age: number;
}

@Component({
  selector: 'app-signal-forms',
  standalone: true,
  imports: [FormField, JsonPipe],
  templateUrl: './signal-forms-component.html',
  styleUrl: '../../19_angular-features/signals/styles/interactive-demo.scss',
})
export class SignalFormsComponent {
  readonly model = signal<RegistrationModel>({
    email: '',
    password: '',
    age: 18,
  });

  readonly registrationForm = form(this.model, schema => {
    required(schema.email, { message: 'Email is required' });
    email(schema.email, { message: 'Enter a valid email' });
    required(schema.password, { message: 'Password is required' });
    required(schema.age, { message: 'Age is required' });
  });

  readonly submitted = signal<RegistrationModel | null>(null);

  submit(): void {
    if (this.registrationForm().valid()) {
      this.submitted.set(this.model());
    } else {
      this.submitted.set(null);
    }
  }

  reset(): void {
    this.model.set({ email: '', password: '', age: 18 });
    this.submitted.set(null);
  }
}
