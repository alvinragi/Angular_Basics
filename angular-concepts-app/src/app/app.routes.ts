import { Routes } from '@angular/router';
import { AnimalDetailsComponent } from './animal-details-component/animal-details-component';

export const routes: Routes = [
    {
        // when the user navigates to the 'animal-details' path, the AnimalDetailsComponent will be displayed in the router outlet.
        path: 'animal-details',
        component: AnimalDetailsComponent
    }
];
