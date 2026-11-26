import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { DashboardComponent } from './shared/dashboard/dashboard.component';
import { NavigationComponent } from './shared/navigation/navigation.component';
import { RentalStore } from './store/rental.store';

@Component({ 
    selector: 'app-root', 
    standalone: true, 
    imports: [
        CommonModule, 
        RouterOutlet, 
        HeaderComponent, 
        DashboardComponent, 
        NavigationComponent
    ], 
    templateUrl: './app.component.html' 
})
export class AppComponent {
    readonly store = inject(RentalStore);
    constructor() { 
        this.store.load(); 
    }
}
