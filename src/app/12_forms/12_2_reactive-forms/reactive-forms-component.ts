import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  templateUrl: './reactive-forms-component.html',
  imports: [ReactiveFormsModule, JsonPipe],
})
export class ReactiveFormsComponent {
  private fb = inject(FormBuilder);
  registrationForm = this.fb.nonNullable.group({
    userName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
  });
  submittedUser: { userName: string; email: string } | null = null;

  readonly directUserName = new FormControl('', [
    Validators.required,
    Validators.minLength(3),
  ]);
  readonly directEmail = new FormControl('', [Validators.required, Validators.email]);
  directSubmittedUser = '';

  get userNameHasVisibleError(): boolean {
    const control = this.registrationForm.controls.userName;
    return control.invalid && control.touched;
  }

  get emailHasVisibleError(): boolean {
    const control = this.registrationForm.controls.email;
    return control.invalid && control.touched;
  }

  onSubmit() {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    this.submittedUser = this.registrationForm.getRawValue();
  }

  onDirectSubmit(): void {
    if (this.directUserName.invalid || this.directEmail.invalid) {
      this.directUserName.markAsTouched();
      this.directEmail.markAsTouched();
      this.directSubmittedUser = '';
      return;
    }

    this.directSubmittedUser =
      `Username: ${this.directUserName.value ?? ''}, Email: ${this.directEmail.value ?? ''}`;
  }
}
