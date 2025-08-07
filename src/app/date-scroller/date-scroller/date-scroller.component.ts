import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-date-scroller',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './date-scroller.component.html',
  styleUrl: './date-scroller.component.scss'
})
export class DateScrollerComponent {
  dates: Date[] = [];
  selectedDate: Date = new Date();

  @Output() dateSelected = new EventEmitter<Date>();

  constructor() {
    this.generateDatesForCurrentMonth();
  }

  generateDatesForCurrentMonth(): void {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // 0-indexed
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      this.dates.push(new Date(year, month, day));
    }
  }

  selectDate(date: Date): void {
    this.selectedDate = date;
    this.dateSelected.emit(date);
  }

  isSelected(date: Date): boolean {
    return date.toDateString() === this.selectedDate.toDateString();
  }

  scrollLeft(): void {
    document.getElementById('date-container')?.scrollBy({ left: -80, behavior: 'smooth' });
  }

  scrollRight(): void {
    document.getElementById('date-container')?.scrollBy({ left: 80, behavior: 'smooth' });
  }
}
