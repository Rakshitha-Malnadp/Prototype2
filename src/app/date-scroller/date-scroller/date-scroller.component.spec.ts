import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DateScrollerComponent } from './date-scroller.component';

describe('DateScrollerComponent', () => {
  let component: DateScrollerComponent;
  let fixture: ComponentFixture<DateScrollerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateScrollerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DateScrollerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
