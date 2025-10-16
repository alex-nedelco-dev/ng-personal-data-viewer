import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

// PrimeNG imports
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { MultiSelectModule } from 'primeng/multiselect';

import { Person } from '../../../../shared/models/person.model';
import { PersonService } from '../../../../shared/services/person.service';
import { UtilsService } from '../../../../shared/services/utils.service';
import { StatItem } from '../../../../shared/components/stat-card/stat-card.component';
import { TableCellComponent } from '../../../../shared/components/table-cell/table-cell.component';
import { PERSONS_TABLE_COLUMNS, TableColumnConfig } from './table-columns.config';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    CardModule,
    MultiSelectModule,
    TableCellComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  persons: Person[] = [];
  filteredPersons: Person[] = [];
  isLoading: boolean = false;
  error: string | null = null;

  // Table configuration
  columns: TableColumnConfig[] = PERSONS_TABLE_COLUMNS;
  
  piiTypeOptions: any[] = [];
  dataSourceOptions: any[] = [];
  
  // Custom filter values
  piiTypeFilter: any[] = [];
  
  loading: boolean = true;
  isMobile: boolean = false;
  
  // Statistics data
  statistics: StatItem[] = [];

  private destroy$ = new Subject<void>();

  constructor(
    private personService: PersonService,
    private utilsService: UtilsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log('Dashboard component initialized');
    this.checkMobile();
    this.loadPersons();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  checkMobile(): void {
    this.isMobile = this.utilsService.isMobile();
  }


  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkMobile();
  }

  loadPersons(): void {
    this.isLoading = true;
    this.error = null;
    console.log('Loading persons...');

    this.personService.getPersons()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
            next: (persons) => {
              this.persons = persons;
              this.filteredPersons = persons;
              this.prepareStatistics();
              this.initializeFilterOptions();
              this.loading = false;
              this.isLoading = false;
            },
        error: (error) => {
          this.error = error.message || 'Unknown error occurred';
          this.isLoading = false;
        }
      });
  }

  onViewPerson(person: Person): void {
    this.router.navigate(['/persons/person', person.id]);
  }

  onRetry(): void {
    this.loadPersons();
  }

  initializeFilterOptions(): void {
    this.piiTypeOptions = this.utilsService.getPIITypeOptions(this.persons);
    this.dataSourceOptions = this.utilsService.getDataSourceOptions(this.persons);
  }

  getFilterOptions(filterField?: string): any[] {
    if (filterField === 'piiTypes') {
      return this.piiTypeOptions;
    } else if (filterField === 'dataSources') {
      return this.dataSourceOptions;
    }
    return [];
  }

  getFilterValue(field: string): any[] {
    if (field === 'piiTypes') {
      return this.piiTypeFilter;
    }
    return [];
  }

  onFilterChange(field: string, value: any[]): void {
    if (field === 'piiTypes') {
      this.piiTypeFilter = value;
      this.applyCustomFilters();
    }
  }

  applyCustomFilters(): void {
    this.filteredPersons = this.persons.filter(person => {
      if (this.piiTypeFilter.length > 0) {
        const personPiiTypes = person.piiTypes || [];
        const hasMatchingPiiType = this.piiTypeFilter.some(filterType => 
          personPiiTypes.includes(filterType.value)
        );
        if (!hasMatchingPiiType) {
          return false;
        }
      }
      return true;
    });
  }

  private prepareStatistics(): void {
    this.statistics = [
      { value: this.utilsService.getTotalPersons(this.persons), label: 'Total Persons' },
      { value: this.utilsService.getTotalPIIItems(this.persons), label: 'Total PII Items' },
      { value: this.utilsService.getAverageDataSources(this.persons), label: 'Data Sources per Person' }
    ];
  }
}
