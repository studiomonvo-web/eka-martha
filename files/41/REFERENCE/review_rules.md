# Supplier statement reconciliation

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## REVIEW RULES

- Period: statement dates 1 to 31 October 2026. A statement_date outside October is an exception.
- invoice_no must be unique in the statement file. A repeat is an exception.
- ledger_amount must equal statement_amount. A difference is an exception.
- ledger_status may be Posted or Cleared. Any other value is an exception.
- supplier_account must match the account recorded for that supplier in the reference. An unknown account is an exception.
- Do not change a side to force a match. Report the difference.
