import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  template: '',
})
export class AppProps {
  protected readonly title = signal('Adan');
}
