import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { Person } from '../../models/person.model';
import { UtilsService } from '../../services/utils.service';

export interface TableCellConfig {
  dataType: 'text' | 'tags' | 'count' | 'actions';
  field: string;
  value?: any;
}

@Component({
  selector: 'app-table-cell',
  standalone: true,
  imports: [
    CommonModule,
    TagModule,
    ButtonModule
  ],
  templateUrl: './table-cell.component.html',
  styleUrls: ['./table-cell.component.scss']
})
export class TableCellComponent {
  @Input() config!: TableCellConfig;
  @Input() person!: Person;
  @Input() showActions: boolean = true;
  
  @Output() viewClick = new EventEmitter<Person>();
  @Output() copyClick = new EventEmitter<string>();

  constructor(public utilsService: UtilsService) {}

  onViewClick(): void {
    this.viewClick.emit(this.person);
  }

  onCopyClick(value: string): void {
    this.copyClick.emit(value);
  }

  getPIITypeSeverity(piiType: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' {
    return this.utilsService.getPIITypeSeverity(piiType);
  }

  getPersonFieldValue(field: string): any {
    return (this.person as any)[field];
  }
}
