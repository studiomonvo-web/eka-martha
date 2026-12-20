# Tuition receipts ledger check

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The education programme collects tuition for ten classes. Receipts are written at the front desk and keyed into the ledger later, so the two records can drift. Raka Firmansyah wants the October receipts read before the education report goes out.

## CLIENT REQUEST

Raka wrote: "Please read the October tuition receipts against the fee list. Flag any amount that is not on the list, any receipt number that repeats, and anything without a deposit reference. Do not change an amount you cannot support."

## FILES PROVIDED

- tuition_receipts.csv — 110 rows.

## WHAT YOU NEED TO DO

- Read each receipt against the fee list and the rules.
- Prepare a clean list of receipts that can go into the report.
- Prepare an exception list with the field and the reason.
- Put both into tuition_receipt_check.xlsx.
- Write a short note: receipts read, receipts clean, receipts held, and what you need from Raka.

## REVIEW RULES

- Period: receipt dates 1 to 31 October 2026. A receipt_date outside October is an exception.
- amount must equal one of the fees on the fee list in the reference. Any other amount is an exception.
- receipt_no must be unique. A repeat is an exception.
- Every row needs a deposit_ref. A blank deposit reference is an exception.
- ledger_status may be Recorded or Held. Any other value is an exception.
- Do not reject a row. Hold it back and say why.

## DELIVERABLE

- clean receipt list, inside tuition_receipt_check.xlsx
- exception list, inside tuition_receipt_check.xlsx
- tuition_receipt_check.xlsx
- a short check note

## QUALITY CHECK BEFORE DELIVERY

- Clean amounts foot, and the total is stated in the note.
- Every exception points at a field in the file.
- Payer names and receipt numbers are copied exactly.
- Blank cells stay blank. Do not invent a deposit reference.
- The note answers the request and a colleague can see the next action.

## REMOTE WORK SKILL BEING PRACTICED

Receipt-to-deposit checking
