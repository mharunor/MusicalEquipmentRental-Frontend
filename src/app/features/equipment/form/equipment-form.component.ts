import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EquipmentRequest } from '../../../models/rental.models';

@Component({ 
    selector: 'app-equipment-form', 
    standalone: true, 
    imports: [CommonModule, FormsModule], 
    templateUrl: './equipment-form.component.html' 
})
export class EquipmentFormComponent {
    @Input({ required: true }) equipment!: EquipmentRequest;
    @Input() equipmentId: number | null = null;
    @Input() busy = false;
    @Output() save = new EventEmitter<EquipmentRequest>();
    @Output() cancel = new EventEmitter<void>();
}
