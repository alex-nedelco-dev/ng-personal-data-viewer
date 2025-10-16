import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { PersonDetailsComponent } from './person-details.component';
import { PersonService } from '../../../../shared/services/person.service';
import { UtilsService } from '../../../../shared/services/utils.service';
import { Person } from '../../../../shared/models/person.model';

describe('PersonDetailsComponent', () => {
  let component: PersonDetailsComponent;
  let fixture: ComponentFixture<PersonDetailsComponent>;
  let personService: jasmine.SpyObj<PersonService>;
  let utilsService: jasmine.SpyObj<UtilsService>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: jasmine.SpyObj<ActivatedRoute>;

  const mockPerson: Person = {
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
  };

  beforeEach(async () => {
    const personServiceSpy = jasmine.createSpyObj('PersonService', ['getPersonById']);
    const utilsServiceSpy = jasmine.createSpyObj('UtilsService', [
      'isMobile', 'prepareBreadcrumbItems', 'preparePersonProfile', 
      'preparePIIConfig', 'prepareDataSourcesConfig'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const activatedRouteSpy = jasmine.createSpyObj('ActivatedRoute', [], {
      snapshot: {
        paramMap: {
          get: jasmine.createSpy('get').and.returnValue('1')
        }
      }
    });

    await TestBed.configureTestingModule({
      imports: [PersonDetailsComponent],
      providers: [
        { provide: PersonService, useValue: personServiceSpy },
        { provide: UtilsService, useValue: utilsServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PersonDetailsComponent);
    component = fixture.componentInstance;
    personService = TestBed.inject(PersonService) as jasmine.SpyObj<PersonService>;
    utilsService = TestBed.inject(UtilsService) as jasmine.SpyObj<UtilsService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRoute = TestBed.inject(ActivatedRoute) as jasmine.SpyObj<ActivatedRoute>;

    personService.getPersonById.and.returnValue(of(mockPerson));
    utilsService.isMobile.and.returnValue(false);
    utilsService.prepareBreadcrumbItems.and.returnValue([]);
    utilsService.preparePersonProfile.and.returnValue({} as any);
    utilsService.preparePIIConfig.and.returnValue({} as any);
    utilsService.prepareDataSourcesConfig.and.returnValue({} as any);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load person on init', () => {
    component.ngOnInit();
    expect(personService.getPersonById).toHaveBeenCalledWith(1);
    expect(component.person).toEqual(mockPerson);
  });

  it('should handle errors', () => {
    const errorMessage = 'Failed to load person';
    personService.getPersonById.and.returnValue(throwError(() => new Error(errorMessage)));
    component.loadPerson();
    expect(component.error).toBe(errorMessage);
  });

  it('should navigate back to dashboard', () => {
    component.onBackToDashboard();
    expect(router.navigate).toHaveBeenCalledWith(['/persons/dashboard']);
  });
});