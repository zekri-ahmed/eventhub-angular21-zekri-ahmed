# EventHub: Student Activities

An Angular 21 event catalog for a student association. The local dataset contains six activities in three categories: Creative, Science and Community. Three activities have free entry.

## Requirements

Node.js 24 and npm are needed. This project uses Angular 21.2 and TypeScript 5.9. Exact package versions are saved in `package-lock.json`.

## Start the application

From this project folder, run:

```sh
npm ci
npm start -- --port 4318
```

Open http://localhost:4318. Run `npm run build` to generate the production version in `dist/eventhub-purple/browser`.

## Files and components

| Component             | Purpose                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| HeaderComponent       | Shows the title and navigation links in the sidebar. The selected page uses `routerLinkActive`.                            |
| EventListComponent    | Holds the activities, selected category and favorite IDs in Signals. Computes the filtered activities and favorites count. |
| EventCardComponent    | Displays one activity received through `input()`. Uses `output()` to tell the list when its favorite button is clicked.    |
| EventDetailsComponent | Receives the route parameter through `input()` and displays the selected activity. Handles an unknown ID.                  |
| AboutComponent        | Describes the association and how the catalog works. Uses lazy loading.                                                    |
| NotFoundComponent     | Handles an unknown address and links back to the catalog.                                                                  |

Components use separate `.ts`, `.html` and `.css` files. `src/app/data/activity-data.ts` contains the local event array, and `src/app/models/activity.model.ts` defines its fields. The same data is used by the list and details pages.

## Implemented features

- Standalone Angular components and local TypeScript data.
- Signals with `set()`, `update()` and `computed()`.
- Category dropdown that filters the cards.
- Favorites selected by card buttons; the parent updates the IDs and counter.
- `@for` with `track item.id`, an `@empty` message, and `@if` / `@else`.
- Interpolation, image property binding, click/change event binding, and date/currency/uppercase pipes.
- `/events`, `/events/:id`, `/about`, an empty-path redirect and a wildcard fallback.
- `provideRouter()`, `router-outlet`, `routerLink` and `routerLinkActive`.
- Route inputs enabled by `withComponentInputBinding()`.
- About loaded with `loadComponent()`.
- Desktop sidebar, horizontal activity cards and a mobile layout.

No API, database or login is needed. Favorites are stored only while the catalog component is open.

## Manual demonstration

1. Open the application and check that the six activities display.
2. Select Creative, Science and Community; each category has two activities.
3. Add two favorites, remove one, and check the counter and button states.
4. Open a View details link and check the activity information.
5. Try `/events/999` to display the unknown-event message.
6. Try `/missing` to display the unknown-page message.
7. Navigate between Event catalog and About the project, checking the active navigation item.
8. To exercise `@empty`, temporarily replace `signal(ACTIVITIES)` with `signal(ACTIVITIES.slice(0, 0))` in EventListComponent. Check “No events available”, then restore the data.
9. Open the browser Network tab, disable cache and reload `/events`. Select About the project: its JavaScript chunk should load on the first visit.
10. Check the layout at a mobile width.

## Screenshots

![Catalog page](docs/catalog.jpg)

![Activity details](docs/activity.jpg)

## Personal repository

This folder is a separate local Git repository with three development commits. Before publishing, set the correct student's name and email, personalize the project name if required, and create an empty personal repository:

```sh
git config user.name "STUDENT_NAME"
git config user.email "STUDENT_EMAIL"
git remote add origin REPOSITORY_URL
git push -u origin main
```

The `.gitignore` excludes dependencies and generated build output. Ensure the instructor can access the repository.
