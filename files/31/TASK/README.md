# Multi-currency transaction log check

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Some payments and receipts are in other currencies, recorded in rupiah using the day’s rate. The manager wants the rupiah column rechecked row by row before the month is closed.

## CLIENT REQUEST

Raka wrote: "Check every foreign-currency row. The rupiah amount must equal the amount times the rate. Flag anything that does not tie and any currency we do not deal in."

## FILES PROVIDED

- fx_log.csv — 84 rows.

## WHAT YOU NEED TO DO

- Recompute idr_amount for each row.
- Compare stated and recomputed.
- Flag unknown currencies and zero rates.
- Put the checked log and exceptions in fx_check.xlsx.
- Write a short note with the total difference.

## REVIEW RULES

- Currencies dealt: USD, SGD, EUR, JPY. Any other currency is an exception.
- idr_amount must equal amount times rate, rounded to the nearest rupiah.
- rate must be greater than zero.
- Every row needs a reference.
- Do not adjust the rate. Recompute the rupiah and report the difference.

## DELIVERABLE

- checked log
- exception list
- fx_check.xlsx
- a short note with the total difference

## QUALITY CHECK BEFORE DELIVERY

- Rounding is stated and applied the same way.
- Differences are shown with direction.
- Unknown currencies are named.
- References are copied exactly.
- The note gives the total difference.

## REMOTE WORK SKILL BEING PRACTICED

Rechecking foreign-currency rows against their rate so the rupiah figure can be trusted.
