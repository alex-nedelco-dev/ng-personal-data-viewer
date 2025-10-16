import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCardComponent, StatItem } from '../stat-card/stat-card.component';

export interface PersonProfile {
  name: string;
  email?: string;
  stats: StatItem[];
}

@Component({
  selector: 'app-person-profile-card',
  standalone: true,
  imports: [CommonModule, StatCardComponent],
  templateUrl: './person-profile-card.component.html',
  styleUrls: ['./person-profile-card.component.scss']
})
export class PersonProfileCardComponent {
  @Input() profile!: PersonProfile;
  @Input() showEmail: boolean = true;
}
