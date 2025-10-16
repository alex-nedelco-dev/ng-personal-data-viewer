import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { PersonService } from '../../../../shared/services/person.service';
import { UtilsService } from '../../../../shared/services/utils.service';
import { Person } from '../../../../shared/models/person.model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let personService: jasmine.SpyObj<PersonService>;
  let utilsService: jasmine.SpyObj<UtilsService>;
  let router: jasmine.SpyObj<Router>;

  const mockPersons: Person[] = [
    {
      id: 1,
      name: 'John Doe',
      pii: {
        email: ['john.doe@example.com'],
        phone_number: ['+1234567890']
      },
      dataSources: {
        documents: ['doc1.pdf'],
        databases: ['db1'],
        emails: ['email1'],
        chats: ['chat1']
      }
    }
  ];

  beforeEach(async () => {
    const personServiceSpy = jasmine.createSpyObj('PersonService', ['getPersons']);
    const utilsServiceSpy = jasmine.createSpyObj('UtilsService', [
      'isMobile', 'getTotalPersons', 'getTotalPIIItems', 'getAverageDataSources',
      'getPIITypeOptions', 'getDataSourceOptions'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        { provide: PersonService, useValue: personServiceSpy },
        { provide: UtilsService, useValue: utilsServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    personService = TestBed.inject(PersonService) as jasmine.SpyObj<PersonService>;
    utilsService = TestBed.inject(UtilsService) as jasmine.SpyObj<UtilsService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    personService.getPersons.and.returnValue(of(mockPersons));
    utilsService.isMobile.and.returnValue(false);
    utilsService.getTotalPersons.and.returnValue(1);
    utilsService.getTotalPIIItems.and.returnValue(2);
    utilsService.getAverageDataSources.and.returnValue(4);
    utilsService.getPIITypeOptions.and.returnValue([]);
    utilsService.getDataSourceOptions.and.returnValue([]);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load persons on init', () => {
    component.ngOnInit();
    expect(personService.getPersons).toHaveBeenCalled();
    expect(component.persons).toEqual(mockPersons);
  });

  it('should handle errors', () => {
    const errorMessage = 'Failed to load persons';
    personService.getPersons.and.returnValue(throwError(() => new Error(errorMessage)));
    component.loadPersons();
    expect(component.error).toBe(errorMessage);
  });

  it('should navigate to person details', () => {
    const person = mockPersons[0];
    component.onViewPerson(person);
    expect(router.navigate).toHaveBeenCalledWith(['/persons/person', person.id]);
  });
});