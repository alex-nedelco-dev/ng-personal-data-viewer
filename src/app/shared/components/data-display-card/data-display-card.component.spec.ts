import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataDisplayCardComponent, DataDisplayConfig } from './data-display-card.component';

describe('DataDisplayCardComponent', () => {
  let component: DataDisplayCardComponent;
  let fixture: ComponentFixture<DataDisplayCardComponent>;

  const mockConfig: DataDisplayConfig = {
    title: 'Test Data',
    icon: 'pi-test',
    badge: '5 items',
    showCopyButton: true,
    sections: [
      {
        type: 'email',
        icon: 'pi pi-envelope',
        label: 'Email',
        items: ['test@example.com'],
        count: 1,
        unit: 'items'
      }
    ]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataDisplayCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataDisplayCardComponent);
    component = fixture.componentInstance;
    component.config = mockConfig;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit copyClick event', () => {
    spyOn(component.copyClick, 'emit');
    component.onCopyClick('test text');
    expect(component.copyClick.emit).toHaveBeenCalledWith('test text');
  });
});