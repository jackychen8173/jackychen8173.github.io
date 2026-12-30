---
layout: page
title: Notare
description: Tutoring platform with an AI assistant that drafts feedback for tutors to approve
img: assets/img/projects/notare.png
importance: 1
category: personal
---

Notare is a full-stack platform for tutors to run their courses: lessons, assignments, quizzes, a shared calendar and student work in one place. I use it in my own tutoring practice, including AP Computer Science A.

**Live site:** [notarelearn.com](https://notarelearn.com)

{% include figure.liquid loading="eager" path="assets/img/projects/notare.png" title="Notare home page" class="img-fluid rounded z-depth-1" %}

## What it does

- Separate tutor, student and admin roles, with Google sign-in
- A lesson builder, self-marking quizzes and a shared calendar
- Java in the browser, with step-through execution. Student code runs in isolated Vercel Sandbox microVMs
- **Sage**, an assistant built on Claude with structured output and 35 tools

## Keeping a person in charge of the AI

Sage can draft feedback and suggest changes, but anything that changes data waits for the tutor to confirm it. AI-drafted feedback stays hidden from students until the tutor releases it. A review queue tracks each draft through its states.

## Tech stack

- **Backend:** Java, Spring Boot, Spring Security (JWT), PostgreSQL, Flyway
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, CodeMirror 6
- **Hosting:** Railway and Vercel
