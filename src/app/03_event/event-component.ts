import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-event',
  templateUrl: './event-component.html',
  styleUrl: './event-component.scss',
})
export class EventComponent {
  plainName = 'Name Person';
  plainMessage = '';

  readonly signalName = signal('Name Person');
  readonly signalNameLength = computed(() => this.signalName().length);
  readonly signalNameStatus = computed(() =>
    this.signalNameLength() >= 5 ? 'Long name' : 'Short name',
  );
  readonly signalMessage = signal('');

  onPlainInput(event: Event): void {
    console.log(event);
    if (event.target instanceof HTMLInputElement) {
      this.plainName = event.target.value;
    }
  }

  onPlainClick(): void {
    this.plainMessage = `Clicked for ${this.plainName}`;
  }

  onPlainEnter(value: string): void {
    this.plainMessage = `Enter pressed for ${value}`;
  }

  // Signal version
  onSignalInput(value: string): void {
    this.signalName.set(value);
  }

  onSignalClick(): void {
    this.signalMessage.set(`Clicked for ${this.signalName()}`);
  }

  onSignalEnter(value: string): void {
    this.signalMessage.set(`Enter pressed for ${value}`);
  }
}
