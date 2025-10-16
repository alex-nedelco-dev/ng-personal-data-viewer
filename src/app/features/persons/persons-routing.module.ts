import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PersonDetailsComponent } from './components/person-details/person-details.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'person/:id',
    component: PersonDetailsComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    DashboardComponent,
    PersonDetailsComponent
  ],
  exports: [RouterModule]
})
export class PersonsRoutingModule { }
