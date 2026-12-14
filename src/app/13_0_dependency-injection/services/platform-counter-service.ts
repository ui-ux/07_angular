import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'platform',
})
export class PlatformCounterService {
  private static nextInstanceId = 0;

  readonly instanceId = ++PlatformCounterService.nextInstanceId;
  count = 0;

  increment(): void {
    this.count += 1;
  }
}
