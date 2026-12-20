# Two-bank reconciliation

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The foundation runs two bank accounts — an operating account and a programme account. The cash book keeps both in one file. The manager wants each account reconciled separately before the month is reported.

## CLIENT REQUEST

Raka wrote: "Reconcile September for both accounts. Show me what is timing, what is genuinely missing, and what I have to chase. Keep the two accounts apart."

## FILES PROVIDED

- cash_book.csv — 150 rows.

## WHAT YOU NEED TO DO

- Split the file by account.
- Match rows on both references and amount.
- List unpresented and unrecorded items per account.
- List wrong-account postings.
- Put it in reconciliation_sep.xlsx with a short note.

## REVIEW RULES

- account is Operating or Programme. The two accounts are reconciled separately.
- A row matches when statement_ref and book_ref both exist and the amount agrees.
- A row with a book_ref but no statement_ref is in the book, not the statement — a timing (unpresented) item.
- A row with a statement_ref but no book_ref is in the statement, not the book — a timing (unrecorded) item.
- A row on the wrong account is a posting error, not a timing item.
- Direction is In or Out; the reconciliation sign follows the direction.

## DELIVERABLE

- Operating reconciliation
- Programme reconciliation
- reconciliation_sep.xlsx
- a short note of what to chase

## QUALITY CHECK BEFORE DELIVERY

- Each account is shown on its own.
- Timing items are separated from missing items.
- References are copied exactly.
- The closing balance from each side is shown.
- The note says what to chase and by when.

## REMOTE WORK SKILL BEING PRACTICED

Tying the cash book to more than one bank account and naming the timing differences.
