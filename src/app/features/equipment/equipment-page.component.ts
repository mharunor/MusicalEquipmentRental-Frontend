import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EquipmentRequest, EquipmentResponse } from '../../models/rental.models';
import { RentalStore } from '../../store/rental.store';
import { EquipmentFormComponent } from './form/equipment-form.component';
import { EquipmentListComponent } from './list/equipment-list.component';

@Component({ 
    selector: 'app-equipment-page', 
    standalone: true, 
    imports: [CommonModule, EquipmentFormComponent, EquipmentListComponent], 
    templateUrl: './equipment-page.component.html' 
})
export class EquipmentPageComponent {
    readonly store = inject(RentalStore);
    equipmentId: number | null = null;
    equipment: EquipmentRequest = {  name: '', category: '', dailyRate: 0 };
    resetEquipment() { 
        this.equipmentId = null; 
        this.equipment = { name: '', category: '', dailyRate: 0 }; 
    }
    editEquipment(e: EquipmentResponse) { 
        this.equipmentId = e.id; 
        this.equipment = { name: e.name, category: e.category, dailyRate: e.dailyRate }; 
    }
    saveEquipment(request: EquipmentRequest) { 
        this.store.write('equipment', this.equipmentId, request, () => this.resetEquipment()); 
    }
    remove(id: number) { 
        if (confirm('Delete this record?')) this.store.remove('equipment', id); }
}
