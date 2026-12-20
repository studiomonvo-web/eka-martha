# Tax withholding recapitulation

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Payments to vendors carry withholding tax at a rate that depends on the service. The monthly recap must tie to the tax documents before it is filed. The manager wants the recap rebuilt from the payment rows.

## CLIENT REQUEST

Raka wrote: "Rebuild the September withholding recap. Recheck every rate against the amount, and tell me which rows cannot be filed because the tax document is missing."

## FILES PROVIDED

- withholding.csv — 92 rows.

## WHAT YOU NEED TO DO

- Recompute wht_amount for each row.
- Compare the stated and recomputed amounts.
- Flag rates outside the list and periods outside 2026-09.
- List Final rows with no tax document.
- Put it in withholding_recap.xlsx with a short note.

## REVIEW RULES

- Allowed rates are 2% and 2.5% only. Any other rate is an exception.
- wht_amount must equal gross_amount times wht_rate, rounded to the nearest rupiah.
- period must be 2026-09.
- status is Draft or Final. A Final row needs a tax_doc_no.
- A missing tax_doc_no on a Final row is a filing blocker.
- Do not change a rate. Flag it.

## DELIVERABLE

- recap by vendor
- exception list
- withholding_recap.xlsx
- a short note of filing blockers

## QUALITY CHECK BEFORE DELIVERY

- Every rate is checked, not assumed.
- Rounding is stated.
- Final rows are tested for a document.
- Vendor names are copied as written.
- The note names the filing blockers.

## REMOTE WORK SKILL BEING PRACTICED

Recalculating withholding on payments and making the recap tie to the tax documents.
