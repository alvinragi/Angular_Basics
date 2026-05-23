import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-animal-details-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './animal-details-component.html',
  styleUrl: './animal-details-component.scss',
})
export class AnimalDetailsComponent {
  
  // Parent -> Child communication
  // the input property is used to receive data from the parent component
  @Input() parentMessage = '';

  // Child -> Parent communication
  @Output() childEvent = new EventEmitter<string>();
  sendData() {
    this.childEvent.emit('Dog');
  }

  // Component state. This is where you define properties that hold data for the component.
  animalName = 'Dog';
  animalImage =
    'https://images.unsplash.com/photo-1517849845537-4d257902454a';

  showInfo = true;

  animals = ['Dog', 'Cat', 'Lion'];

  // Method
  changeAnimal(): void {
    this.animalName = 'Tiger';
  }

  toggleInfo(): void {
    this.showInfo = !this.showInfo;
  }
}