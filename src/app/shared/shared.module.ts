import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Reusable components
import { PersonCardComponent } from './components/person-card/person-card.component';
import { NavigationBreadcrumbComponent } from './components/navigation-breadcrumb/navigation-breadcrumb.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';
import { DataDisplayCardComponent } from './components/data-display-card/data-display-card.component';
import { PersonProfileCardComponent } from './components/person-profile-card/person-profile-card.component';
import { TableCellComponent } from './components/table-cell/table-cell.component';

// Services
import { PersonService } from './services/person.service';
import { UtilsService } from './services/utils.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PersonCardComponent,
    NavigationBreadcrumbComponent,
    StatCardComponent,
    DataDisplayCardComponent,
    PersonProfileCardComponent,
    TableCellComponent
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PersonCardComponent,
    NavigationBreadcrumbComponent,
    StatCardComponent,
    DataDisplayCardComponent,
    PersonProfileCardComponent,
    TableCellComponent
  ],
  providers: [
    PersonService,
    UtilsService
  ]
})
export class SharedModule { }
