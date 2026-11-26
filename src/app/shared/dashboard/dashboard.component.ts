import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RentalState } from '../../models/rental.models';
@Component({ 
    selector: 'app-dashboard', 
    standalone: true, 
    imports: [CommonModule], 
    templateUrl: './dashboard.component.html' 
})
export class DashboardComponent {
    @Input({ required: true }) 
    state!: RentalState;
}
