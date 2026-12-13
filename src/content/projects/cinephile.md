---
title: Cinephile
description: A native Android app for movie discovery, personalized recommendations, custom collections and quizzes.
order: 3
year: 2025
stack: [Kotlin, Android, Room, Retrofit, MVVM, TMDB API]
repository: https://github.com/agharahimov/cinephile
demo: https://youtube.com/shorts/8QJl7lFUrig?feature=share
screenshots:
  - src: /images/cinephile.webp
    alt: Cinephile’s Android interface for browsing personal movie lists
    width: 480
    height: 1079
    caption: Custom movie collections in the Android app.
---

## My contribution

Cinephile was a team project. I focused on database architecture, backend and domain logic, the recommendation engine and data integration. The repository credits the other team members for their contributions.

## Design

The app uses MVVM to organize the Android UI, domain logic and data access. Room stores ratings, favorites and the relationships between movies and collections. Retrofit retrieves movie details through TMDB. The recommendation engine uses local favorites and ratings to build a genre profile, and quizzes draw their questions from saved movies.

## Demonstration

The linked video shows the Android application. Live discovery and movie metadata depend on TMDB.
