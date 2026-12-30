---
layout: page
title: Habitually
description: Habit tracker with streaks, weekly charts and a 365-day heatmap
img: assets/img/projects/habitually.png
importance: 7
category: personal
github: https://github.com/jackychen8173/habit-tracker-frontend
---

A full-stack habit tracker for logging daily habits and seeing how consistent you have been over a year.

**Code:** [frontend](https://github.com/jackychen8173/habit-tracker-frontend) and [backend](https://github.com/jackychen8173/habit-tracker-backend)

{% include figure.liquid loading="eager" path="assets/img/projects/habitually.png" title="Habitually analytics page" class="img-fluid rounded z-depth-1" %}

<div class="caption">The analytics page, shown with sample data.</div>

## How it works

- A REST API handles accounts, habits, daily logs, and weekly and monthly summaries
- Streaks work for daily habits and for goals of 3 or 5 times a week, with a one-day grace period
- The React frontend shows a 365-day heatmap, a calendar and weekly bar charts

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, Recharts
- **Backend:** Node.js, Express, PostgreSQL, JWT
