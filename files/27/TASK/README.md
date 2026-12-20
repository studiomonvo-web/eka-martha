# Recurring subscription audit

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The foundation pays several tools and services every month. Some were signed up for a trial and never reviewed. The manager wants the recurring costs brought under control before the next budget.

## CLIENT REQUEST

Raka wrote: "List what we pay every month and flag the ones we should question — unused, duplicated, or without an owner. Do not cancel anything; I will decide."

## FILES PROVIDED

- subscriptions.csv — 74 rows.

## WHAT YOU NEED TO DO

- Read each subscription.
- Compute the monthly cost for each.
- Flag dormant, unowned, and duplicate rows.
- Put it in subscription_review.xlsx.
- Write a short note with the possible monthly saving.

## REVIEW RULES

- billing_cycle is Monthly, Quarterly, or Annual. Any other value is an exception.
- A subscription with no owner is a question.
- A subscription with last_used older than 90 days before 30 September 2026 is dormant.
- Two subscriptions to the same service are a duplicate.
- status may be Active, Trial, or Cancelled. A Cancelled row is not a live cost.
- Do not cancel anything. List the questions.

## DELIVERABLE

- current cost list
- questions list
- subscription_review.xlsx
- a short note with possible savings

## QUALITY CHECK BEFORE DELIVERY

- Quarterly and annual costs are normalised to monthly.
- Dormant flags use the 90-day rule.
- Owners are copied as written.
- No subscription is cancelled.
- The note states the monthly saving and the next action.

## REMOTE WORK SKILL BEING PRACTICED

Reading the list of repeating charges and finding what is unused, doubled, or not allowed.
