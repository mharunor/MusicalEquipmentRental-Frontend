import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RentalApiService } from '../../services/rental-api.service';
@Component({ 
    selector: 'app-location', 
    standalone: true, 
    imports: [
        CommonModule, 
        FormsModule
    ], 
    templateUrl: './location.component.html' 
})
export class LocationComponent {
    private readonly api = inject(RentalApiService);
    zip = ''; 
    location = '';
    
    onZipChange() {
        if (!this.zip) this.location = '';
    }
    
    lookup() { 
        this.location = 'Looking up…'; 
        this.api.lookup(this.zip).subscribe({
            next: r => 
                this.location = r.places
                                .map(p => p['place name'] + ', ' + p.state)
                                .join('; ') 
                                || 'No locations found', error: e => this.location = e.error?.message 
                                || 'Location lookup failed' 
        }); 
    }
}
