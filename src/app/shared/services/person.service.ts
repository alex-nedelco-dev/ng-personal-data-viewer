import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private readonly API_URL = '/assets/data/piis.json';

  constructor(private http: HttpClient) { }

  /**
   * Get all persons from the JSON file
   */
  getPersons(): Observable<Person[]> {
    return this.http.get<Person[]>(this.API_URL).pipe(
      map(persons => persons.map(person => this.enrichPersonData(person))),
      catchError(this.handleError)
    );
  }

  /**
   * Get a specific person by ID
   */
  getPersonById(id: number): Observable<Person | undefined> {
    return this.getPersons().pipe(
      map(persons => persons.find(person => person.id === id)),
      catchError(this.handleError)
    );
  }


  /**
   * Enrich person data with computed fields for filtering
   */
  private enrichPersonData(person: Person): Person {
    // Extract PII types and format them for filtering
    const piiTypes = Object.keys(person.pii).filter(key => {
      const value = person.pii[key];
      return Array.isArray(value) && value.length > 0;
    }).map(key => this.formatPIIKey(key));

    // Calculate data sources count
    const dataSourcesCount = Object.values(person.dataSources).reduce((count, value) => {
      return count + (Array.isArray(value) ? value.length : 0);
    }, 0);

    return {
      ...person,
      piiTypes,
      dataSourcesCount
    };
  }

  /**
   * Format PII key for display and filtering
   */
  private formatPIIKey(key: string): string {
    return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  private handleError(error: any): Observable<never> {
    console.error('PersonService Error:', error);
    console.error('Error details:', {
      status: error.status,
      statusText: error.statusText,
      message: error.message,
      url: error.url
    });
    
    if (error.status === 404) {
      return throwError(() => new Error('Persons data file not found. Please ensure piis.json exists in assets/data/'));
    }
    
    if (error.status === 0) {
      return throwError(() => new Error('Network error. Please check your connection.'));
    }
    
    if (error.status === 200 && error.error) {
      return throwError(() => new Error('Invalid JSON format in data file.'));
    }
    
    return throwError(() => new Error(`An unexpected error occurred while loading persons data: ${error.message}`));
  }
}
