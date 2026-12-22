import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CanActivateGuard } from './can-activate-guard';

@Component({
  selector: 'app-can-activate',
  templateUrl: './can-activate-component.html',
  imports: [],
})
export class CanActivateComponent {
  constructor(
    private guard: CanActivateGuard,
    private router: Router,
  ) {}

  get isAllowed(): boolean {
    return this.guard.allowed;
  }

  get isProtectedRoute(): boolean {
    return this.router.url.includes('can-activate-protected');
  }

  setAllowed(allowed: boolean): void {
    this.guard.setAllowed(allowed);
  }

  openProtectedPage(): void {
    void this.router.navigate(['/home/can-activate-protected']);
  }
}
