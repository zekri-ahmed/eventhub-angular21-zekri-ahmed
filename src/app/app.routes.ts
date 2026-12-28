import { Routes } from '@angular/router';
import { EventListComponent } from './pages/event-list/event-list.component';
import { EventDetailsComponent } from './pages/event-details/event-details.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventListComponent, title: 'Event catalog' },
  { path: 'events/:id', component: EventDetailsComponent, title: 'Activity details' },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then((page) => page.AboutComponent),
    title: 'About EventHub',
  },
  { path: '**', component: NotFoundComponent, title: 'Page not found' },
];
