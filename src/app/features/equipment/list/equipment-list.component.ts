import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EquipmentResponse } from '../../../models/rental.models';
@Component({ 
    selector: 'app-equipment-list', 
    standalone: true, 
    imports: [CommonModule], 
    templateUrl: './equipment-list.component.html' 
})
export class EquipmentListComponent {
    @Input() items: EquipmentResponse[] = [];
    @Input() busy = false;
    @Output() edit = new EventEmitter<EquipmentResponse>();
    @Output() remove = new EventEmitter<number>();
}
