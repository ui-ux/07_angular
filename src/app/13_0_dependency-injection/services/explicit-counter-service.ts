import { Injectable } from '@angular/core';

@Injectable()
export class ExplicitCounterService {
  private static nextInstanceId = 0;

  readonly instanceId = ++ExplicitCounterService.nextInstanceId;
  count = 0;

  increment(): void {
    this.count += 1;
  }
}
