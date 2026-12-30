---
layout: page
title: Memory Tracker
description: Java analysis tool that finds which inputs use the most memory
img: assets/img/projects/memory-tracker.png
importance: 8
category: school
github: https://github.com/jackychen8173/Memory-Tracker
---

A static analysis tool for Java, built in a team of five for CPSC 410 at UBC. It reads a program without running it, estimates how much memory each branch uses, and reports which inputs lead to the heaviest one.

**Code:** [Memory-Tracker](https://github.com/jackychen8173/Memory-Tracker)

{% include figure.liquid loading="eager" path="assets/img/projects/memory-tracker.png" title="Memory Tracker output" class="img-fluid rounded z-depth-1" %}

<div class="caption">Output for the sample program in the repository.</div>

## How it works

- The Spoon library turns the Java source into a syntax tree
- The tool walks the tree, adding up the memory each branch allocates for variables and arrays
- For each branch condition, it traces the variables back to the program inputs that set them

In the sample above, it finds a branch that uses about 40 MB because of one large array.

## Tech stack

Java, Spoon, Maven, JUnit
