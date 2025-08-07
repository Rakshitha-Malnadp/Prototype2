import { Component } from '@angular/core';
import { DateScrollerComponent } from '../../date-scroller/date-scroller/date-scroller.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  standalone: true,
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss'],
  imports: [DateScrollerComponent,CommonModule]  // add CommonModule and your date-scroller if required
})
export class OrderComponent {
  selectedDate: Date = new Date('2025-04-13');

  jobs = [
    {
      orderNumber: 'KL 657 PJ',
      jobNumber: 'SO1242561',
      person: 'Szabo Jacob',
      time: '08:30 - 15:30 | 06:00 hrs'
    },
    {
      orderNumber: 'KL 643 AZ',
      jobNumber: 'SO1242562',
      person: 'Antal András',
      time: '15:30 - 17:30 | 02:00 hrs'
    },
    {
      orderNumber: 'SV 235 JU',
      jobNumber: 'SO1242563',
      person: 'Hajdú Szilveszter',
      time: '17:30 - 21:30 | 02:00 hrs'
    }
  ];

  onDateSelected(date: Date) {
    this.selectedDate = date;
    // TODO: Update this.jobs based on the selected date from your backend or service
  }
}
