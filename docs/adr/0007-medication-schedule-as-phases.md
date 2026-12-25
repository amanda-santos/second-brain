# 7. Medication Schedule modeled as a composition of phases

Date: 2025-12-25

## Status

Accepted

## Context

Patients need to record when a medication is due. A naive model (times of day + days of week, or a free-text "when") cannot represent real IBD regimens. Biologics such as infliximab run an **induction** at weeks 0, 2, 6 and then **maintenance** every 8 weeks. That is both a list of explicit, irregular dates and, afterward, a regular interval — in one regimen.

v1 stores and displays the schedule and lets the patient log intakes manually; reminder delivery is deferred to v1.1 (ADR 0001, and the v1 scope decision). The schedule model must not need migration when delivery is added.

## Decision

A **Schedule** is a composition of one or more **Schedule Phases**. Each phase is one of:

1. **Daily/weekly recurrence** — times of day on chosen weekdays.
2. **Interval recurrence** — every N days/weeks from an anchor date.
3. **Explicit dates** — a fixed list of specific dates (induction).

Phases chain, so "explicit induction dates, then an interval maintenance phase" is expressible. Times are stored as local time plus the patient's time zone, so future delivery fires correctly.

## Consequences

- The schema stores phases as rows/records belonging to a Schedule, not a single pattern column; computing "next due date" walks the phases.
- v1.1 reminder delivery reads the same phases; no migration needed.
- The schedule editor UI is more complex than a single recurrence picker, justified by real regimens it must support.
- Time-zone handling must be explicit from day one, even though v1 does not yet fire reminders.
