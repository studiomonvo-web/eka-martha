# Petty cash count and top-up

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The office keeps a petty cash box with a fixed float. Every entry changes the float, and the custodian asks for a top-up when the box runs low. The manager only approves a top-up on a book that adds up.

## CLIENT REQUEST

Raka wrote: "Check the September petty cash book. Show me the float as it should be, find the entries that break the running balance, and tell me the top-up the box needs. Do not change a figure you cannot support."

## FILES PROVIDED

- petty_cash_book.csv — 88 rows.

## WHAT YOU NEED TO DO

- Recompute the running float row by row.
- List the rows where the float does not follow.
- List Out rows with a missing receipt.
- State the top-up the box needs.
- Put it into petty_cash_review.xlsx with a short note.

## REVIEW RULES

- Period: 1 to 30 September 2026.
- float_after must equal the previous float_after plus an In amount or minus an Out amount. The first row starts from the opening float in the reference.
- direction is In or Out. A payment (Out) needs a receipt_no. Cash returned (In) may leave receipt_no blank.
- float_after must never go below zero.
- The top-up equals the opening float minus the final float_after.
- Do not change an amount. Hold the row and say where it breaks.

## DELIVERABLE

- float check sheet
- exception list
- petty_cash_review.xlsx
- a short note with the top-up needed

## QUALITY CHECK BEFORE DELIVERY

- The running float is recomputed, not assumed.
- Every exception points at a row and a column.
- Receipt numbers are copied as written.
- Blank cells stay blank.
- The top-up figure is shown with the working behind it.

## REMOTE WORK SKILL BEING PRACTICED

Following a petty cash book, proving the float, and asking for a top-up only when the numbers hold.
