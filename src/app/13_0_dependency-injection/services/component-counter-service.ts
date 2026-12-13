export class ComponentCounterService {
  private static nextInstanceId = 0;

  readonly instanceId = ++ComponentCounterService.nextInstanceId;
  count = 0;

  increment(): void {
    this.count += 1;
  }
}
