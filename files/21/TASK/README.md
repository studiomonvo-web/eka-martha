# Vendor payment batch check

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Yayasan Mentari Nusantara releases vendor payments in one batch each week. Once the batch is marked Final it is loaded to the bank and cannot be pulled back without a long correction. The finance manager wants the batch read before release.

## CLIENT REQUEST

Raka wrote: "Please read the September batch before I release it. Hold anything that is not supported, and give me the list with the reason. Do not release an amount you cannot tie to the invoice and the purchase order."

## FILES PROVIDED

- vendor_payments.csv — 104 rows.

## WHAT YOU NEED TO DO

- Read the batch against the rules.
- List the rows that can be released.
- List the rows that are held back, each with the field and the reason.
- Put both lists into vendor_payment_check.xlsx.
- Write a short note: rows read, rows released, rows held, and what you need from Raka.

## REVIEW RULES

- Period: due dates 1 to 30 September 2026. A due date outside that month is an exception.
- invoice_amount must equal po_amount. A difference is an exception.
- invoice_no must be unique in the batch. A repeat is an exception.
- approval_status must be Approved before release. Pending is held, not rejected.
- bank_account must be one of the approved vendor accounts listed in the reference.
- batch may be Open or Final. A Final row that fails a rule still has to be reported.

## DELIVERABLE

- release list, inside vendor_payment_check.xlsx
- held list, inside vendor_payment_check.xlsx
- vendor_payment_check.xlsx
- a short release note

## QUALITY CHECK BEFORE DELIVERY

- Released amounts foot to the batch total.
- Every hold names the column that fails.
- Bank accounts are copied exactly, no digits moved.
- Invoice numbers and PO numbers are copied as written.
- The note answers the request and a colleague can see the next action.

## REMOTE WORK SKILL BEING PRACTICED

Checking a payment run against approvals and source documents before it is released, and saying what cannot go.
