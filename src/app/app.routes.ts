import { Routes } from '@angular/router';
export const routes: Routes = [
    { 
        path: '', 
        pathMatch: 'full', 
        redirectTo: 'equipment' 
    },
    { 
        path: 'equipment', 
        loadComponent: () => import('./features/equipment/equipment-page.component').then(m => m.EquipmentPageComponent) 
    },
    { 
        path: 'bookings', 
        loadComponent: () => import('./features/bookings/booking-page.component').then(m => m.BookingPageComponent) 
    },
    { 
        path: 'location', 
        loadComponent: () => import('./features/location/location.component').then(m => m.LocationComponent) 
    },
    { 
        path: '**', 
        redirectTo: 'equipment' 
    }
];
