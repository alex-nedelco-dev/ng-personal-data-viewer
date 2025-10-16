import { TestBed } from '@angular/core/testing';
import { UtilsService } from './utils.service';
import { Person } from '../models/person.model';

describe('UtilsService', () => {
  let service: UtilsService;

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

  const mockPersons: Person[] = [mockPerson];

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UtilsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should detect mobile devices', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 500,
    });
    expect(service.isMobile()).toBe(true);
  });

  it('should get total persons count', () => {
    expect(service.getTotalPersons(mockPersons)).toBe(1);
  });


  it('should prepare person profile', () => {
    const profile = service.preparePersonProfile(mockPerson);
    expect(profile.name).toBe('John Doe');
    expect(profile.email).toBe('john.doe@example.com');
  });
});