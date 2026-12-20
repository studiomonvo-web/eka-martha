# Monthly cash-flow forecast

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The manager plans two months ahead, week by week. Each week opens with the last week’s closing balance. The forecast must tie or a spending decision could be made on the wrong number.

## CLIENT REQUEST

Raka wrote: "Build the weekly cash-flow and keep it tied. closing must equal opening plus in minus out, and each week must open with the last closing. Flag any week that goes negative."

## FILES PROVIDED

- cashflow_weeks.csv — 60 rows.

## WHAT YOU NEED TO DO

- Recompute closing for each week.
- Check the chain between weeks.
- Flag negative weeks.
- Put the corrected forecast and the breaks in cashflow_review.xlsx.
- Write a short note.

## REVIEW RULES

- closing must equal opening plus inflows minus outflows.
- The opening balance of a week must equal the closing of the week before.
- A negative closing is flagged.
- week is a whole number and runs in order.
- Do not change an amount. Flag the week that breaks the chain.

## DELIVERABLE

- corrected forecast
- break list
- cashflow_review.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Every closing is recomputed.
- The chain is checked, not assumed.
- Negative weeks are flagged.
- Amounts are copied exactly.
- The note names the week that breaks the chain.

## REMOTE WORK SKILL BEING PRACTICED

Building a weekly cash-flow from the rows and keeping the opening and closing balances tied.
