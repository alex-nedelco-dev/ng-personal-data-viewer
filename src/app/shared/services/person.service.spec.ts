import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PersonService } from './person.service';
import { Person } from '../models/person.model';
import { throwError } from 'rxjs';

describe('PersonService', () => {
  let service: PersonService;
  let httpMock: HttpTestingController;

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

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PersonService]
    });
    service = TestBed.inject(PersonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all persons', () => {
    service.getPersons().subscribe(persons => {
      expect(persons.length).toBe(1);
      expect(persons[0].name).toBe('John Doe');
    });

    const req = httpMock.expectOne('/assets/data/piis.json');
    req.flush(mockPersons);
  });

  it('should handle HTTP errors', () => {
    service.getPersons().subscribe({
      next: () => fail('Should have failed'),
      error: (error) => {
        expect(error.message).toContain('Persons data file not found');
      }
    });

    const req = httpMock.expectOne('/assets/data/piis.json');
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
  });
});