---
title: SOC Log Anomaly Detection
description: A coursework application for comparing anomaly detection and deterministic rules during log review and incident investigation.
order: 2
stack: [Python, FastAPI, scikit-learn, React, TypeScript, SQLite]
repository: https://github.com/agharahimov/ai-soc-log-anomaly-detection
screenshots:
  - src: /images/soc.webp
    alt: SOC dashboard showing alert trends, severity and ingestion integrity for a synthetic dataset
    width: 1260
    height: 875
    caption: Dashboard populated with the bundled synthetic logs.
---

## My contribution

I built this local security analytics application for university cybersecurity coursework to explore how different detection approaches support analyst triage.

## Design

A FastAPI pipeline normalizes uploaded logs into SQLite. Deterministic rules and unsupervised models generate alerts that can be compared in a React dashboard. An analyst can add notes, record triage status and review related events on a timeline.

## Evaluation and limitations

The repository documents a comparison of rule matches, Isolation Forest and Local Outlier Factor on 49 synthetic events. The models were fitted and scored on the same batch, which has no systematic ground-truth labels. The counts describe how differently the methods flagged the sample and cannot establish detection accuracy. The application is intended for local coursework demonstrations.
