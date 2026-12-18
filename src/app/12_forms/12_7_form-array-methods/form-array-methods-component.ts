import { Component } from '@angular/core';
import { FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-array-methods',
  templateUrl: './form-array-methods-component.html',
  imports: [ReactiveFormsModule],
})
export class FormArrayMethodsComponent {
  readonly names = new FormArray<FormControl<string>>([
    new FormControl('Ada', { nonNullable: true }),
  ]);
  selectedValue = '';

  push(): void {
    this.names.push(new FormControl('Bob', { nonNullable: true }));
  }

  removeAt(): void {
    if (this.names.length > 0) {
      this.names.removeAt(this.names.length - 1);
    }
  }

  at(): void {
    this.selectedValue = this.names.at(0)?.value ?? '';
  }

  insert(): void {
    this.names.insert(
      0,
      new FormControl('First', { nonNullable: true }),
    );
  }

  clear(): void {
    this.names.clear();
  }
}
