import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnimalDetailsComponent } from './animal-details-component/animal-details-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AnimalDetailsComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-concepts-app');
  appMessage = 'Message from parent component';

  // This method is called when the child component emits an event. The value emitted by the child component is passed as an argument to this method.
  handleChildEvent(value: string) {
    console.log(value);
  }
}
