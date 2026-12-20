# Cash advance settlement review

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Departments take cash advances for field work and settle them with receipts. Settlements drift in late, and some come back short without a note. Raka Firmansyah wants the October advances reviewed before the November advances are released.

## CLIENT REQUEST

Raka wrote: "Please review the October cash advances. List every advance that is still open, every advance settled short, and anything settled after the deadline. Send me one list with the amounts still outstanding."

## FILES PROVIDED

- cash_advances.csv — 72 rows.

## WHAT YOU NEED TO DO

- Read each advance against the rules.
- Prepare a settled list of advances that are fully settled in time.
- Prepare an open list: unsettled, partly settled, settled short, or late, each with the outstanding amount.
- Put both into advance_settlement_review.xlsx.
- Write a short note: advances reviewed, fully settled, still outstanding, and the total outstanding.

## REVIEW RULES

- Advances were issued 1 to 20 October 2026; settlements were due by 31 October 2026.
- settled_amount must not exceed advance_amount. A larger settlement is an exception.
- settlement_status must be Settled, Partly Settled, or Open. Any other value is an exception.
- A row marked Settled must have settled_amount equal to advance_amount. A short settlement on a Settled row is an exception.
- A settled row needs a settlement_date and at least one receipt. A settlement_date outside October is an exception.
- Do not assume a receipt exists. Work from the file.

## DELIVERABLE

- settled list, inside advance_settlement_review.xlsx
- open list with outstanding amounts, inside advance_settlement_review.xlsx
- advance_settlement_review.xlsx
- a short note with the total outstanding

## QUALITY CHECK BEFORE DELIVERY

- Outstanding amounts foot to the total stated in the note.
- Every exception names the field that fails.
- Staff names and advance ids are copied exactly.
- Blank settlement cells stay blank. Do not invent a date.
- The note answers the request and a colleague can see the next action.

## REMOTE WORK SKILL BEING PRACTICED

Cash advance tracking
