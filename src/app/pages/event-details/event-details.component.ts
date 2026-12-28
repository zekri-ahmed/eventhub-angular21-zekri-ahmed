import { Component, computed, input } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ACTIVITIES } from '../../data/activity-data';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.css',
})
export class EventDetailsComponent {
  id = input.required<string>();
  selectedActivity = computed(() => ACTIVITIES.find((item) => String(item.id) === this.id()));
}
