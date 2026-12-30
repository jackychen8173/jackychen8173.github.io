---
layout: page
title: Leaf Vein Simulation
description: Simulating how the hormone auxin patterns leaf veins, in C++ and in the browser
img: assets/img/projects/leaf.png
importance: 1
category: research
github: https://github.com/jackychen8173/leaf-sim
---

Research work at BCIT on how leaf veins form. The model follows auxin, a plant hormone, as it moves between cells through PIN transport proteins and plasmodesmata (small channels between cells). It implements the model published by Holloway et al. (2025).

**Try it:** [Leaf vein simulator](https://jackychen8173.github.io/leaf-sim/) runs in your browser.

**Code:** [leaf-sim](https://github.com/jackychen8173/leaf-sim) (TypeScript) and [tissue-simulator](https://github.com/jackychen8173/tissue-simulator) (C++)

{% include figure.liquid loading="eager" path="assets/img/projects/leaf.png" title="Leaf vein simulator" class="img-fluid rounded z-depth-1" %}

<div class="caption">
    A strand of high auxin forming from the leaf edge toward the base.
</div>

## Browser simulator

- Brings work from three separate tools into one page, with no installation
- Runs an RK45 solver in a Web Worker, so the page stays responsive
- Matches the C++ model to about 3 parts per million on a test strip
- Lets you change parameters, choose or draw a leaf shape, and replay experiments

## C++ tissue simulator

- Wrote 5 reaction and transport classes covering PIN-driven auxin transport and how PIN is allocated to cell walls
- Wrote a Python generator for the tissue geometry, reaction model and solver input files
- Scaled the leaf model from 120 to 500 cells
- Fixed a symmetry bug in how plasmodesmata conductance was stored on cell walls

## Tech stack

TypeScript, React, Vite, Web Workers, C++, Python, ParaView, MorphoDynamX
