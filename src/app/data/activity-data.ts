import { Activity } from '../models/activity.model';

export const ACTIVITIES: Activity[] = [
  {
    "id": 101,
    "title": "Portrait Photography",
    "category": "Creative",
    "date": "2027-03-03",
    "place": "Arts Building",
    "price": 6,
    "imageUrl": "covers/activity-101.svg",
    "description": "Practice composition and natural light while taking portraits. A phone camera is enough to participate."
  },
  {
    "id": 102,
    "title": "Astronomy Evening",
    "category": "Science",
    "date": "2027-03-05",
    "place": "Observatory",
    "price": 0,
    "imageUrl": "covers/activity-102.svg",
    "description": "Observe the night sky with the campus astronomy club and learn to identify several constellations."
  },
  {
    "id": 103,
    "title": "Book Exchange",
    "category": "Community",
    "date": "2027-03-09",
    "place": "Library Hall",
    "price": 0,
    "imageUrl": "covers/activity-103.svg",
    "description": "Bring a book you have finished and exchange it with another student. All genres are welcome."
  },
  {
    "id": 104,
    "title": "Campus Garden Day",
    "category": "Community",
    "date": "2027-03-12",
    "place": "University Garden",
    "price": 0,
    "imageUrl": "covers/activity-104.svg",
    "description": "Help plant vegetables and care for the campus garden. Tools and gloves will be provided."
  },
  {
    "id": 105,
    "title": "Watercolor Basics",
    "category": "Creative",
    "date": "2027-03-16",
    "place": "Art Room 2",
    "price": 8,
    "imageUrl": "covers/activity-105.svg",
    "description": "Try basic watercolor techniques and complete a small painting. Paper, brushes and colors are included."
  },
  {
    "id": 106,
    "title": "Simple Electronics",
    "category": "Science",
    "date": "2027-03-19",
    "place": "Physics Laboratory",
    "price": 4,
    "imageUrl": "covers/activity-106.svg",
    "description": "Build a small circuit and learn how resistors and LEDs work. No previous electronics experience is required."
  }
];
