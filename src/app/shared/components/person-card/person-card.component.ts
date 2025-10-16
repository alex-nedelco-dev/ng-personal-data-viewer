import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-person-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './person-card.component.html',
  styleUrls: ['./person-card.component.scss']
})
export class PersonCardComponent {
  @Input() person!: Person;
  @Input() showActions: boolean = true;
  @Output() viewDetails = new EventEmitter<Person>();
  @Output() editPerson = new EventEmitter<Person>();
  @Output() deletePerson = new EventEmitter<Person>();

  onViewDetails(): void {
    this.viewDetails.emit(this.person);
  }

  onEditPerson(): void {
    this.editPerson.emit(this.person);
  }

  onDeletePerson(): void {
    this.deletePerson.emit(this.person);
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  getAvatarUrl(): string {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(this.person.name)}&size=100&background=random`;
  }

  getPIICount(): number {
    return Object.values(this.person.pii).reduce((count, value) => {
      return count + (Array.isArray(value) ? value.length : 0);
    }, 0);
  }

  getDataSourcesCount(): number {
    return Object.values(this.person.dataSources).reduce((count, value) => {
      return count + (Array.isArray(value) ? value.length : 0);
    }, 0);
  }

  getPIIKeys(): string[] {
    return Object.keys(this.person.pii).filter(key => {
      const value = this.person.pii[key];
      return Array.isArray(value) && value.length > 0;
    });
  }

  formatPIIKey(key: string): string {
    return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
}
