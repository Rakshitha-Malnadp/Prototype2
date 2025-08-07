import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobTimerComponent } from './job-timer.component';

describe('JobTimerComponent', () => {
  let component: JobTimerComponent;
  let fixture: ComponentFixture<JobTimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobTimerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(JobTimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
