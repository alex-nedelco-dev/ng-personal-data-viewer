import { Injectable } from '@angular/core';
import { Person } from '../models/person.model';
import { StatItem } from '../components/stat-card/stat-card.component';
import { PersonProfile } from '../components/person-profile-card/person-profile-card.component';
import { DataDisplayConfig, DataSection } from '../components/data-display-card/data-display-card.component';
import { BreadcrumbItem } from '../components/navigation-breadcrumb/navigation-breadcrumb.component';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  constructor() { }


  formatPIIKey(key: string): string {
    return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  getPIITypeSeverity(piiType: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' {
    const severityMap: { [key: string]: 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' } = {
      'email': 'info',
      'phone_number': 'success',
      'address': 'warn',
      'ssn': 'danger',
      'credit_card': 'danger',
      'bank_account': 'danger',
      'passport': 'warn',
      'driver_license': 'warn'
    };
    return severityMap[piiType] || 'secondary';
  }

  // Statistics utilities
  getTotalPersons(persons: Person[]): number {
    return persons.length;
  }

  getTotalPIIItems(persons: Person[]): number {
    return persons.reduce((total, person) => total + this.getPIICount(person), 0);
  }

  getAverageDataSources(persons: Person[]): number {
    if (persons.length === 0) return 0;
    const total = persons.reduce((total, person) => total + this.getDataSourcesCount(person), 0);
    return Math.round((total / persons.length) * 10) / 10;
  }

  // Mobile detection
  isMobile(): boolean {
    return window.innerWidth <= 768;
  }

    // Copy to clipboard
    copyToClipboard(text: string): Promise<void> {
      return navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard:', text);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    }

    // Person-specific utilities
    getPIICount(person: Person): number {
      if (!person) return 0;
      return Object.values(person.pii).reduce((count, value) => {
        return count + (Array.isArray(value) ? value.length : 0);
      }, 0);
    }

    getDataSourcesCount(person: Person): number {
      if (!person) return 0;
      return Object.values(person.dataSources).reduce((count, value) => {
        return count + (Array.isArray(value) ? value.length : 0);
      }, 0);
    }

    getPIIKeys(person: Person): string[] {
      if (!person) return [];
      return Object.keys(person.pii).filter(key => {
        const value = person.pii[key];
        return Array.isArray(value) && value.length > 0;
      });
    }

  // Filter options utilities
  getPIITypeOptions(persons: Person[]): any[] {
    const piiTypes = new Set<string>();
    
    persons.forEach(person => {
      if (person.piiTypes) {
        person.piiTypes.forEach(piiType => {
          piiTypes.add(piiType);
        });
      }
    });

    return Array.from(piiTypes).sort().map(type => ({
      label: type,
      value: type
    }));
  }

  getDataSourceOptions(persons: Person[]): any[] {
    const dataSources = new Set<string>();
    
    persons.forEach(person => {
      // Add data source types
      if (person.dataSources.documents && person.dataSources.documents.length > 0) {
        dataSources.add('Documents');
      }
      if (person.dataSources.databases && person.dataSources.databases.length > 0) {
        dataSources.add('Databases');
      }
      if (person.dataSources.emails && person.dataSources.emails.length > 0) {
        dataSources.add('Emails');
      }
      if (person.dataSources.chats && person.dataSources.chats.length > 0) {
        dataSources.add('Chats');
      }
    });

    return Array.from(dataSources).sort().map(source => ({
      label: source,
      value: source
    }));
  }

  // Data preparation utilities for person details
  prepareBreadcrumbItems(person: Person): BreadcrumbItem[] {
    return [
      { label: 'Dashboard', route: '/persons/dashboard' },
      { label: person.name, isActive: true }
    ];
  }

  preparePersonProfile(person: Person): PersonProfile {
    const stats: StatItem[] = [
      { value: this.getPIICount(person), label: 'PII Items' },
      { value: this.getDataSourcesCount(person), label: 'Data Sources' },
      { value: this.getPIIKeys(person).length, label: 'PII Types' }
    ];

    return {
      name: person.name,
      email: person.pii['email'] && person.pii['email'].length > 0 ? person.pii['email'][0] : undefined,
      stats: stats
    };
  }

  preparePIIConfig(person: Person): DataDisplayConfig {
    const sections: DataSection[] = this.getPIIKeys(person).map(key => ({
      type: key,
      icon: 'pi pi-tag',
      label: this.formatPIIKey(key),
      items: person.pii[key] || [],
      count: person.pii[key]?.length || 0,
      unit: 'items'
    }));

    return {
      title: 'Personally Identifiable Information',
      icon: 'pi pi-id-card',
      badge: `${this.getPIICount(person)} items`,
      sections: sections,
      showCopyButton: true
    };
  }

  prepareDataSourcesConfig(person: Person): DataDisplayConfig {
    const sections: DataSection[] = [];

    // Documents
    if (person.dataSources.documents.length > 0) {
      sections.push({
        type: 'documents',
        icon: 'pi pi-file',
        label: 'Documents',
        items: person.dataSources.documents,
        count: person.dataSources.documents.length,
        unit: 'files'
      });
    }

    // Databases
    if (person.dataSources.databases.length > 0) {
      sections.push({
        type: 'databases',
        icon: 'pi pi-server',
        label: 'Databases',
        items: person.dataSources.databases,
        count: person.dataSources.databases.length,
        unit: 'databases'
      });
    }

    // Emails
    if (person.dataSources.emails.length > 0) {
      sections.push({
        type: 'emails',
        icon: 'pi pi-envelope',
        label: 'Emails',
        items: person.dataSources.emails,
        count: person.dataSources.emails.length,
        unit: 'emails'
      });
    }

    // Chats
    if (person.dataSources.chats.length > 0) {
      sections.push({
        type: 'chats',
        icon: 'pi pi-comments',
        label: 'Chats',
        items: person.dataSources.chats,
        count: person.dataSources.chats.length,
        unit: 'chats'
      });
    }

    return {
      title: 'Data Sources',
      icon: 'pi pi-database',
      badge: `${this.getDataSourcesCount(person)} sources`,
      sections: sections,
      showCopyButton: false
    };
  }
}
