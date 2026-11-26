import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingRequest, BookingResponse } from '../../models/rental.models';
import { RentalStore } from '../../store/rental.store';
import { BookingFormComponent } from './form/booking-form.component';
import { BookingListComponent } from './list/booking-list.component';

@Component({ 
    selector: 'app-booking-page', 
    standalone: true, 
    imports: [
        CommonModule, 
        BookingFormComponent, 
        BookingListComponent
    ], 
    templateUrl: './booking-page.component.html' })
export class BookingPageComponent {
    readonly store = inject(RentalStore);
    bookingId: number | null = null;
    booking: BookingRequest = { 
        equipmentId: null, 
        customer: '', 
        startDate: '', 
        endDate: '' 
    };
    resetBooking() { 
        this.bookingId = null; 
        this.booking = { 
            equipmentId: null, 
            customer: '', 
            startDate: '', 
            endDate: '' 
        }; 
    }
    editBooking(b: BookingResponse) { 
        this.bookingId = b.id; 
        this.booking = { 
            equipmentId: b.equipment.id, 
            customer: b.customer, 
            startDate: b.startDate, 
            endDate: b.endDate 
        }; 
    }
    saveBooking(request: BookingRequest) {  
        this.store.write('bookings', this.bookingId, request, () => this.resetBooking()); 
    }
    remove(id: number) { 
        if (confirm('Delete this record?')) 
            this.store.remove('bookings', id); 
    }
}
