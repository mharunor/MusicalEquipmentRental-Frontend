export type RentalResource = 'equipment' | 'bookings';

export interface EquipmentRequest { 
    name: string; 
    category: string; 
    dailyRate: number 
}
export interface EquipmentResponse extends EquipmentRequest { 
    id: number 
}
export interface BookingResponse { 
    id: number; 
    equipment: EquipmentResponse; 
    customer: string; 
    startDate: string; 
    endDate: string; 
    totalCost: number 
}
export interface BookingRequest { 
    equipmentId: number | null; 
    customer: string; 
    startDate: string; 
    endDate: string 
}
export interface Location { 
    places: { 'place name': string; state: string }[] 
}

export interface RentalState { 
    equipment: EquipmentResponse[]; 
    bookings: BookingResponse[]; 
}
