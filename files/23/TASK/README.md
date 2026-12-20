# Duplicate payment review

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

After a busy quarter the manager suspects the same invoice was paid more than once. The log mixes several payment runs. Nothing is cancelled until the doubles are proven from the rows.

## CLIENT REQUEST

Raka wrote: "Go through the quarter and tell me where we may have paid the same thing twice. Give me the pairs with the evidence. Do not cancel anything — I will decide."

## FILES PROVIDED

- payments_log.csv — 138 rows.

## WHAT YOU NEED TO DO

- Sort by vendor and invoice_no.
- Find pairs and groups within 30 days.
- Separate genuine duplicates from partial payments.
- Put the findings in duplicate_review.xlsx.
- Write a short note with the money at risk and what you need.

## REVIEW RULES

- A possible duplicate is the same vendor, the same invoice_no, and the same amount, paid within 30 days of each other.
- A different amount on the same invoice is a partial payment, not a duplicate — list it separately.
- status may be Paid, Void, or Held. A Void row is not a live duplicate on its own.
- Two rows are a pair; three or more identical rows are a group.
- Do not merge or cancel rows. List the evidence and stop.

## DELIVERABLE

- duplicate pairs list
- partial-payment list
- duplicate_review.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Every pair shows both payment ids and both dates.
- Days between payments are stated.
- Partial payments are not called duplicates.
- Amounts are copied exactly.
- The note names the money at risk and the next action.

## REMOTE WORK SKILL BEING PRACTICED

Looking for the same money paid twice, and showing the evidence without cancelling anything yourself.
