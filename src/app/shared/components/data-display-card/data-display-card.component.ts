import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DataSection {
  type: string;
  icon: string;
  label: string;
  items: string[];
  count: number;
  unit: string;
}

export interface DataDisplayConfig {
  title: string;
  icon: string;
  badge: string;
  sections: DataSection[];
  showCopyButton?: boolean;
}

@Component({
  selector: 'app-data-display-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-display-card.component.html',
  styleUrls: ['./data-display-card.component.scss']
})
export class DataDisplayCardComponent {
  @Input() config!: DataDisplayConfig;
  
  @Output() copyClick = new EventEmitter<string>();

  onCopyClick(value: string): void {
    this.copyClick.emit(value);
  }

  formatLabel(label: string): string {
    return label.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
}
