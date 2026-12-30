---
layout: page
title: Indoor Visual Place Recognition
description: Finding where you are inside a building from a single photo
img: assets/img/projects/indoor-vpr.png
importance: 5
category: school
github: https://github.com/hyeonukim/IndoorLocalization
---

GPS fails indoors. This project tested whether a photo alone can tell you where you are inside a building, using the NYC-Indoor-VPR dataset. I worked with Eric Kim and Henry Chen, and led the retrieval stage.

**Code:** [IndoorLocalization](https://github.com/hyeonukim/IndoorLocalization)

## Approach

I built the retrieval stage: DINOv2 turns each image into an embedding, and FAISS finds the closest matches by cosine similarity. As a team we compared three methods on 1,880 test queries across 9 indoor scenes.

## Results

Share of queries with a correct match within 5 m:

| Method                          | Top 1 | Top 5 | Top 10 | Top 25 |
| ------------------------------- | ----- | ----- | ------ | ------ |
| DINOv2 retrieval, no training   | 10.7% | 38.1% | 52.3%  | 72.2%  |
| With VGGT geometric re-ranking  | 11.1% | 36.6% | 52.3%  | 72.2%  |
| With fine-tuned VGGT re-ranking | 12.1% | 37.4% | 52.3%  | 72.2%  |

Re-ranking helped the top result slightly, but added about 2.15 seconds per query, 31 times the cost of retrieval alone. All three methods tied at 25 candidates.

## Tech stack

Python, PyTorch, DINOv2, VGGT, FAISS, Hugging Face Transformers
