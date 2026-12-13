---
title: LoanFlow
description: An event-driven loan processing simulation with separate customer and officer portals.
order: 1
year: 2026
stack: [Java, Spring Boot, WebFlux, Kafka, PostgreSQL, Redis, Docker, Grafana]
repository: https://github.com/agharahimov/yelobank-loan-service
screenshots:
  - src: /images/loanflow-customer-dashboard.webp
    alt: Customer dashboard listing submitted loan applications and their current states
    width: 1260
    height: 801
    caption: Customer dashboard with synthetic applications.
  - src: /images/loanflow-loan-offer.webp
    alt: Loan offer showing the amount, interest rate and estimated monthly payment
    width: 1260
    height: 801
    caption: The offer a customer reviews before accepting.
  - src: /images/loanflow-loan-status-history.webp
    alt: Active loan application with a timeline of status changes
    width: 1260
    height: 801
    caption: Application details and status history.
  - src: /images/loanflow-officer-review.webp
    alt: Loan officer workspace showing a flagged application awaiting a decision
    width: 1260
    height: 801
    caption: Officer review queue and application details.
  - src: /images/loanflow.webp
    alt: Repayment schedule showing monthly installments and remaining principal for a synthetic loan
    width: 1260
    height: 801
    caption: Repayment schedule for a simulated loan.
---

## My contribution

I started working on loan-processing workflows during my internship at Yelo Bank. I later extended that work independently into LoanFlow, a full-stack portfolio simulation with synthetic accounts and mock financial integrations.

## Workflow and architecture

Customers apply for a loan, review an offer, upload synthetic identity fixtures, sign simulated documents and view an amortized repayment schedule. Officers review flagged applications and retry supported failed operations.

The backend has six application services: a gateway, a loan service and four mock integrations. A PostgreSQL transaction saves workflow changes and outbox records together. The relay publishes to Kafka, and durable idempotency helps keep repeated requests and deliveries from duplicating work. Redis supports gateway rate limiting and refresh-token state. Grafana displays metrics and logs from the local stack.

## Verification

Portfolio verification recorded 187 passing backend tests and a [successful GitHub Actions run](https://github.com/agharahimov/yelobank-loan-service/actions/runs/48131492132). The financial, identity and notification integrations are simulated. LoanFlow is an independent demonstration.
