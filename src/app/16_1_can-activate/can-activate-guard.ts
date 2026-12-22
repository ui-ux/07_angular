import { Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CanActivateGuard implements CanActivate {
  allowed = false;

  canActivate(): boolean {
    return this.allowed;
  }

  setAllowed(allowed: boolean): void {
    this.allowed = allowed;
  }
}
