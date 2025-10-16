import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

// PrimeNG imports
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

// Shared components
import { NavigationBreadcrumbComponent, BreadcrumbItem } from '../../../../shared/components/navigation-breadcrumb/navigation-breadcrumb.component';
import { PersonProfileCardComponent, PersonProfile } from '../../../../shared/components/person-profile-card/person-profile-card.component';
import { DataDisplayCardComponent, DataDisplayConfig } from '../../../../shared/components/data-display-card/data-display-card.component';

import { Person } from '../../../../shared/models/person.model';
import { PersonService } from '../../../../shared/services/person.service';
import { UtilsService } from '../../../../shared/services/utils.service';

@Component({
  selector: 'app-person-details',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    ProgressSpinnerModule,
    NavigationBreadcrumbComponent,
    PersonProfileCardComponent,
    DataDisplayCardComponent
  ],
  templateUrl: './person-details.component.html',
  styleUrls: ['./person-details.component.scss']
})
export class PersonDetailsComponent implements OnInit, OnDestroy {
  person: Person | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  isMobile: boolean = false;
  
  // Component data
  breadcrumbItems: BreadcrumbItem[] = [];
  personProfile: PersonProfile | null = null;
  piiConfig: DataDisplayConfig | null = null;
  dataSourcesConfig: DataDisplayConfig | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private personService: PersonService,
    private utilsService: UtilsService
  ) { }

  ngOnInit(): void {
    this.loadPerson();
    this.checkMobile();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkMobile();
  }

  private checkMobile(): void {
    this.isMobile = this.utilsService.isMobile();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadPerson(): void {
    this.isLoading = true;
    this.error = null;

    const personId = this.route.snapshot.paramMap.get('id');
    
    if (!personId) {
      this.error = 'Invalid person ID';
      this.isLoading = false;
      return;
    }

    this.personService.getPersonById(+personId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (person) => {
          if (person) {
            this.person = person;
            this.prepareComponentData();
          } else {
            this.error = 'Person not found';
          }
          this.isLoading = false;
        },
        error: (error) => {
          this.error = error.message;
          this.isLoading = false;
        }
      });
  }

  onBackToDashboard(): void {
    this.router.navigate(['/persons/dashboard']);
  }


  onRetry(): void {
    this.loadPerson();
  }

  copyToClipboard(text: string): void {
    this.utilsService.copyToClipboard(text);
  }

  private prepareComponentData(): void {
    if (this.person) {
      this.breadcrumbItems = this.utilsService.prepareBreadcrumbItems(this.person);
      this.personProfile = this.utilsService.preparePersonProfile(this.person);
      this.piiConfig = this.utilsService.preparePIIConfig(this.person);
      this.dataSourcesConfig = this.utilsService.prepareDataSourcesConfig(this.person);
    }
  }

  onBreadcrumbClick(item: BreadcrumbItem): void {
    if (item.route) {
      this.router.navigate([item.route]);
    }
  }
}
