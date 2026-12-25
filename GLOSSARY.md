# Glossary

Canonical vocabulary for the Second Brain gut-health journaling app. Devoid of implementation detail.

## Diary

The patient's personal, private log of their gut health over time. Composed of time-stamped **Log Events**. A personal journal only: it makes no diagnostic claim and gives no medical advice. Every clinically-relevant surface carries a non-medical-advice disclaimer, and FODMAP content is framed as educational, to be followed with a dietitian.

## Log Event

A single thing a patient records, stamped with the date and time it happened (not the time it was entered). Each Log Event is one of four kinds: a **Symptom**, a **Meal**, a **Stool Record**, or a **Medication Intake**. Events are independent; they are not nested inside a per-day form.

## Day View

A read view that groups a patient's **Log Events** by calendar date. A presentation concept, not a stored record: the Day is derived from the timestamps of its events.

## Stool Record

A logged bowel movement, classified on the **Bristol Stool Scale** (types 1–7). A kind of **Log Event**.

## Meal

A kind of **Log Event** with a **meal type** (breakfast, lunch, dinner, snack) and a list of **Meal Items**.

## Meal Item

One thing eaten as part of a **Meal**. Either references a **Food** from the catalog, or is a free-text entry the patient typed when the food is not in the catalog. A free-text item carries no **FODMAP Classification**.

## Food

An entry in the app's shared catalog of foods. Carries a **FODMAP Classification** when known. The single source of truth linking the **Diary** (what a patient ate) to the **FODMAP** educational reference.

## FODMAP Classification

Whether a **Food** is low or high FODMAP, per a dated Monash University snapshot. Carries its source, date, and version, because the underlying data changes over time. "Unknown" is a valid value.

## Medication

A medication the patient takes, entered by the patient as free text (name, dose, route, schedule), optionally tagged with a predefined, translatable **Medication Class** (e.g. aminosalicylates, biologics, corticosteroids, antispasmodics) for organization. The app ships no closed drug catalog.

## Medication Intake

A kind of **Log Event** recording that the patient took one of their **Medications** at a given time.

## Schedule

The plan for when a **Medication** is due. Not a single pattern but a composition of one or more **Schedule Phases**, so it can describe real regimens like a biologic's induction-then-maintenance course. In v1 the Schedule is stored and displayed, and the patient logs intakes manually against it; delivery of reminders from it is deferred to v1.1. Times are stored as local time plus the patient's time zone.

## Schedule Phase

One segment of a **Schedule**, of one of three kinds:

- **Daily/weekly recurrence** — one or more times of day on chosen days of the week (e.g. 08:00 and 20:00 every day; 08:00 on Mon/Wed/Fri).
- **Interval recurrence** — every N days or weeks from an anchor date (e.g. every 8 weeks).
- **Explicit dates** — a fixed list of specific dates that follow no regular interval (e.g. an infusion induction at weeks 0, 2, 6).

A real regimen may chain phases: explicit induction dates followed by an interval maintenance phase.

## Reminder Delivery

The act of notifying a patient that a medication is due. Deferred beyond v1: v1 stores the medication list and schedule but does not deliver notifications.

## Export

A patient-initiated download of their own Diary data (PDF or CSV) to share with a doctor or dietitian. The only way diary data leaves the app in v1. There are no clinician accounts: one account is one patient, and data is private to that patient.

## Condition

A gut-health condition a patient may identify with, used only to personalize their Diary. The patient chooses freely; the app never asserts a diagnosis. Each Condition carries an honest **status**: either a recognized formal diagnosis/clinical syndrome (Crohn's, ulcerative colitis, IBS, SIBO, IMO) or an emerging/imprecise term (SIFO, dysbiosis). The educational section explains and differentiates each Condition seriously and didactically, and states its status plainly.

## Patient

The single human a user account represents and whose Diary it holds. One account is one Patient; data is private to that Patient; there are no clinician or shared accounts. Authentication in v1 is email + password with email verification and password reset; social OAuth is deferred.
