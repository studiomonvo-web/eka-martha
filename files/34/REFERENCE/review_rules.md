# Utility meter and billing check

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Electricity and water bills arrive monthly. The manager once caught a bill that did not follow the meter readings. This month he wants the usage and the charge recomputed before the bills are paid.

## CLIENT REQUEST

Raka wrote: "Recompute each bill from the readings. units_used must be current minus previous, and the amount must follow the rate. Flag any bill that does not tie."

## FILES PROVIDED

- utility_bills.csv — 78 rows.

## WHAT YOU NEED TO DO

- Recompute units for each bill.
- Compare with stated_units.
- Recompute the amount from the rate.
- Flag meters that are not registered.
- Put it in utility_check.xlsx with a short note.

## REVIEW RULES

- units_used must equal curr_read minus prev_read.
- stated_units on the bill must equal the recomputed units_used.
- amount must equal units_used times rate.
- curr_read must be greater than prev_read.
- meter must be one of the registered meters in the reference.
- Do not change a reading. Flag the row.

## DELIVERABLE

- recomputed bills
- exception list
- utility_check.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Units are recomputed from the readings.
- Amounts follow the rate exactly.
- Registered meters are applied from the reference.
- Readings are copied exactly.
- The note names the bills to question.

## REMOTE WORK SKILL BEING PRACTICED

Recomputing meter usage and the bill from the readings, and questioning any gap.
