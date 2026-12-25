# 3. Model the diary as time-stamped Log Events, not daily entries

Date: 2025-12-25

## Status

Accepted

## Context

The diary records symptoms, meals, stool, and medication. We had to choose whether a patient fills one form per day, or records each thing as it happens with its own time. For gut conditions, the temporal relationship between a meal and a later symptom (FODMAP triggers, reaction windows) is central to what makes the diary useful.

## Decision

Model the diary as independent, time-stamped **Log Events**. Each event (Symptom, Meal, Stool Record, Medication Intake) carries the date and time it happened, distinct from when it was entered. The **Day View** is a read-only grouping derived from those timestamps, not a stored record.

## Consequences

- Each event kind gets its own table/schema, sharing a common shape (patient, occurred-at timestamp, kind).
- Correlation features (e.g. "symptoms within N hours of a meal") become possible later because the data carries real timestamps.
- The UI must let a patient log a single quick event fast, and also backfill events for an earlier time. There is no monolithic "today" form.
- Reporting/export groups events by day but the store never assumes one record per day.
