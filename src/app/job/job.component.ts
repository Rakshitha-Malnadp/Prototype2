import { Component, Input, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateScrollerComponent } from '../date-scroller/date-scroller/date-scroller.component';

@Component({
  selector: 'app-job',
  standalone: true,
  templateUrl: './job.component.html',
  styleUrls: ['./job.component.scss'],
  imports: [CommonModule,DateScrollerComponent]
})
export class JobComponent {
  onDateSelected(date: Date) {
    console.log('Selected date from scroller:', date);
    // You can add logic here to load jobs for the selected date
  }
}
