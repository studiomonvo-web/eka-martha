# Supplier statement reconciliation

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Yayasan Mentari Nusantara receives a statement from each active supplier every month. Two finance staff keep separate records, so the statements and the payable ledger drift apart. Raka Firmansyah wants the drift found before the October payment run.

## CLIENT REQUEST

Raka wrote: "Please tie the October supplier statements to our payable ledger, invoice by invoice. List every row that does not match, with the side that is wrong if the file shows it. Do not fix an amount from memory."

## FILES PROVIDED

- supplier_statements.csv — 96 rows.

## WHAT YOU NEED TO DO

- Match each statement row to the payable ledger by invoice_no.
- Compare ledger_amount with statement_amount and list every difference.
- List statement rows that match no ledger row.
- Put the matched, mismatched, and unmatched lists into supplier_statement_recon.xlsx.
- Write a short note: rows matched, rows mismatched, rows unmatched, and what you need from Raka.

## REVIEW RULES

- Period: statement dates 1 to 31 October 2026. A statement_date outside October is an exception.
- invoice_no must be unique in the statement file. A repeat is an exception.
- ledger_amount must equal statement_amount. A difference is an exception.
- ledger_status may be Posted or Cleared. Any other value is an exception.
- supplier_account must match the account recorded for that supplier in the reference. An unknown account is an exception.
- Do not change a side to force a match. Report the difference.

## DELIVERABLE

- matched list, inside supplier_statement_recon.xlsx
- mismatch and unmatched lists, inside supplier_statement_recon.xlsx
- supplier_statement_recon.xlsx
- a short reconciliation note

## QUALITY CHECK BEFORE DELIVERY

- Matched amounts foot to the ledger total for matched rows.
- Every mismatch names both amounts as written in the file.
- Invoice numbers are copied exactly, no digits moved.
- Unmatched rows carry the supplier and statement number so Raka can ask the supplier.
- The note answers the request and a colleague can see the next action.

## REMOTE WORK SKILL BEING PRACTICED

Supplier statement reconciliation
