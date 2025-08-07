import { Component } from '@angular/core';
import { DateScrollerComponent } from '../date-scroller/date-scroller/date-scroller.component';
import { CommonModule } from '@angular/common';
import { TagModule } from 'carbon-components-angular';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [DateScrollerComponent,CommonModule,TagModule], // Add your date-scroller component here if needed
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.scss']
})
export class JobListComponent {
  selectedDate: Date = new Date();

  jobs = [
    {
      orderNumber: 'KL 657 PJ',
      jobNumber: 'SO1242561',
      person: 'Szabo Jacob',
      time: '08:30 - 15:30 | 06:00 hrs',
      tasks: [
        {
          name: 'Engine oil service',
          taskCode: '00 00 611',
          slot: '08:30 - 10:00 | 01:30 hrs',
          status: 'upcoming'
        },
        {
          name: 'System Upgrades and Optimizations',
          taskCode: '00 00 613',
          slot: '10:00 - 11:30 | 01:30 hrs',
          status: 'upcoming'
        },
        {
          name: 'Check engine light diagnostics',
          taskCode: '00 00 612',
          slot: '',
          status: 'upcoming'
        }
      ]
    }
  ];

  onDateSelected(date: Date) {
    this.selectedDate = date;
    // Update jobs for selected date if required
  }
}
