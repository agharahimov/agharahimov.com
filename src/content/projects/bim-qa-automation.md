---
title: BIM QA Automation
description: A standalone Python prototype for validating building-model parameters and generating structured QA reports.
order: 4
stack: [Python, JSON, CSV, HTML]
repository: https://github.com/agharahimov/dynamo-python-qa-report
screenshots:
  - src: /images/bim.webp
    alt: Generated HTML report with quality metrics, category totals and a filterable issue table
    width: 1260
    height: 1005
    caption: HTML report generated from the repository’s simulated element data.
---

## My contribution

I built a Python command-line tool that extracts a portable set of parameters from Revit-like JSON exports. Configurable rules check values such as category, Mark and FireRating and identify duplicate element IDs within the export.

## Reporting and verification

The tool produces CSV, JSON, plain-text and HTML reports from the same validation results. The repository’s nine-row synthetic sample produced six noncompliant rows, with eight errors and one warning.

## Integration scope

The repository documents a proposed Dynamo export node. Verification covered the standalone Python workflow with synthetic data. Live Dynamo and Revit execution remains unverified.
