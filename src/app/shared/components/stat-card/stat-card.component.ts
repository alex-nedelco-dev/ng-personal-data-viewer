import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface StatItem {
  value: number | string;
  label: string;
  icon?: string;
}

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.component.html',
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  @Input() stats: StatItem[] = [];
  @Input() variant: 'grid' | 'horizontal' = 'grid';
  @Input() showIcons: boolean = false;
}
