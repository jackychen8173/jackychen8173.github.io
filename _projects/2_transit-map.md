---
layout: page
title: Live Vancouver Transit Map
description: Streaming pipeline that shows late and bunched buses on a live map
img: assets/img/projects/transit.png
importance: 2
category: personal
---

A live map of Metro Vancouver buses that shows which routes are running late and where buses are bunching up, built as a streaming system on TransLink's real-time feed.

{% include figure.liquid loading="eager" path="assets/img/projects/transit.png" title="Transit map" class="img-fluid rounded z-depth-1" %}

<div class="caption">
    The map view, replaying simulated feed data. Orange rings mark bunched buses.
</div>

## How it works

1. A poller reads TransLink's GTFS Realtime feed and publishes it to **Kafka**, keyed by route.
2. A **Python** stream processor works in event time. It removes duplicate and stale reports, then calculates delays, bunching and next arrivals.
3. A **Node.js WebSocket** server sends each browser a snapshot, then only the changes.
4. A **React** and **MapLibre** app draws the map, routes and stop boards.

## Results

These were measured on simulated feed data:

- The WebSocket server handled 5,000 clients with no errors.
- Compressing each update once for all clients cut bandwidth about 6x.
- After a crash, the processor rebuilt its state from Kafka in 10.7 seconds, with identical results.

## Tech stack

Python, Kafka, TypeScript, Node.js, WebSockets, React, MapLibre, Docker, AWS
