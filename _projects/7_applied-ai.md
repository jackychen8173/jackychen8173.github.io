---
layout: page
title: Applied AI Projects
description: Text, image and detection models trained for a BCIT course
img: assets/img/projects/blood-cells-card.png
importance: 4
category: school
github: https://github.com/jackychen8173/AppliedAIProjects
---

Projects from COMP 9130, Applied Artificial Intelligence, in my master's program at BCIT. Most were team projects.

**Code:** [AppliedAIProjects](https://github.com/jackychen8173/AppliedAIProjects)

{% include figure.liquid loading="eager" path="assets/img/projects/blood-cells.png" title="Blood cell detection" class="img-fluid rounded z-depth-1" %}

<div class="caption">
  Blood cells found by the YOLO model, with its confidence in each. Images: BCCD dataset (MIT License).
</div>

## Blood cell detection

A YOLO26n model that finds red cells, white cells and platelets in blood smear images. I handled the data preprocessing, training and tuning, and Savina Cai did the evaluation and report. The best of four runs reached 0.867 mAP@50. White cells were easiest (0.979), and crowded red cells were hardest (0.806).

## Hate speech classification

A DistilBERT model that sorts about 25,000 tweets into hate speech, offensive language or neither. I wrote the PyTorch training loop and handled the class imbalance, since only about 5% of the tweets were hate speech. Alex Liu built the baseline.

| Model                          | Accuracy | Macro F1 |
| ------------------------------ | -------- | -------- |
| TF-IDF and logistic regression | 0.854    | 0.720    |
| Fine-tuned DistilBERT          | 0.905    | 0.776    |

Hate speech stayed the hardest class, with an F1 of 0.49. The model often reacted to slurs without understanding the context.

## Flood mapping

A U-Net in PyTorch that marks flooded areas in photos. Combining cross-entropy with Dice loss raised test mIoU from 0.747 to 0.786.

## Tech stack

Python, PyTorch, Hugging Face Transformers, Ultralytics YOLO, scikit-learn, pandas
