import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RootCounterService {
  private static nextInstanceId = 0;

  readonly instanceId = ++RootCounterService.nextInstanceId;
  count = 0;

  increment(): void {
    this.count += 1;
  }
}
