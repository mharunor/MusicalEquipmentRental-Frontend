import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingResponse } from '../../../models/rental.models';

@Component({ 
    selector: 'app-booking-list', 
    standalone: true, 
    imports: [CommonModule], 
    templateUrl: './booking-list.component.html' 
})
export class BookingListComponent {
    @Input() items: BookingResponse[] = [];
    @Input() busy = false;
    @Output() edit = new EventEmitter<BookingResponse>();
    @Output() remove = new EventEmitter<number>();
}
