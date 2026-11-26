import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  EquipmentResponse, BookingRequest } from '../../../models/rental.models';

@Component({ 
    selector: 'app-booking-form', 
    standalone: true, 
    imports: [
        CommonModule, 
        FormsModule
    ], 
    templateUrl: './booking-form.component.html' 
})
export class BookingFormComponent {
    @Input({ required: true }) booking!: BookingRequest;
    @Input() bookingId: number | null = null;
    @Input() busy = false;
    @Output() save = new EventEmitter<BookingRequest>();
    @Output() cancel = new EventEmitter<void>();
    @Input() items: EquipmentResponse[] = [];
    estimate(items: EquipmentResponse[]) { 
        const rate = items.find(e => e.id === this.booking.equipmentId)?.dailyRate || 0; 
        const days = (Date.parse(this.booking.endDate) - Date.parse(this.booking.startDate)) / 86400000 + 1; 
        return Number.isFinite(days) && days > 0 ? days * rate : 0; 
    }
}
