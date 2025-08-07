import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-job-timer',
  standalone: true,
  templateUrl: './job-timer.component.html',
  styleUrls: ['./job-timer.component.scss']
})
export class JobTimerComponent implements OnInit, OnDestroy {
  // Timer for a full circle (example: 5400 seconds for 1.5hr, or use whatever you need)
  timerTotalSeconds = 5400;
  // For a real timer, keep timerSeconds, timerDisplay, and interval as before:
  timerSeconds = 0;
  timerDisplay = '00:00:00';
  intervalId: any;

  // SVG ring math
  radius = 86;
  circumference = 2 * Math.PI * this.radius;
  get progressOffset() {
    // If time is up, show empty ring; at 0 elapsed, show full ring
    const percent = Math.min(this.timerSeconds / this.timerTotalSeconds, 1);
    return this.circumference * (1 - percent);
  }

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

  ngOnInit() {
    this.startTimer();
  }
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
  startTimer() {
    this.updateTimerDisplay();
    this.intervalId = setInterval(() => {
      if (this.timerSeconds < this.timerTotalSeconds) {
        this.timerSeconds++;
        this.updateTimerDisplay();
      }
    }, 1000);
  }
  updateTimerDisplay() {
    const hours = Math.floor(this.timerSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((this.timerSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (this.timerSeconds % 60).toString().padStart(2, '0');
    this.timerDisplay = `${hours}:${minutes}:${seconds}`;
  }

}
