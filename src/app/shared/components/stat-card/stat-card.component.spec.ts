import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatCardComponent, StatItem } from './stat-card.component';

describe('StatCardComponent', () => {
  let component: StatCardComponent;
  let fixture: ComponentFixture<StatCardComponent>;

  const mockStats: StatItem[] = [
    { value: 10, label: 'Total Items', icon: 'pi-list' },
    { value: 5, label: 'Completed', icon: 'pi-check' }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatCardComponent);
    component = fixture.componentInstance;
    component.stats = mockStats;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});