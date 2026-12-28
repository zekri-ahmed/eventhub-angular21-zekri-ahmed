import { Component, computed, signal } from '@angular/core';
import { ACTIVITIES } from '../../data/activity-data';
import { EventCardComponent } from '../../ui/event-card/event-card.component';

@Component({
  selector: 'app-event-list',
  imports: [EventCardComponent],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css',
})
export class EventListComponent {
  activities = signal(ACTIVITIES);
  category = signal('All');
  favorites = signal<number[]>([]);
  totalFavorites = computed(() => this.favorites().length);
  categories = ['All', 'Creative', 'Science', 'Community'];
  displayedActivities = computed(() =>
    this.activities().filter(
      (item) => this.category() === 'All' || item.category === this.category(),
    ),
  );

  changeFavorite(activityId: number): void {
    this.favorites.update((current) =>
      current.includes(activityId)
        ? current.filter((id) => id !== activityId)
        : current.concat(activityId),
    );
  }
}
