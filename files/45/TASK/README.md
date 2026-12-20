# Quarter-end documentation bundle

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Every quarter the foundation bundles the supporting documents behind its finance report: invoices, receipts, approvals, and statements. The third-quarter bundle is due to the board, and the filing cabinet says one thing while the register says another. Raka Firmansyah wants the bundle indexed before the board meeting.

## CLIENT REQUEST

Raka wrote: "Please build the Q3 bundle index from the register. List every document that is unfiled, every document with a period outside the quarter, and anything with an approval problem. Do not mark a document filed that the file does not support."

## FILES PROVIDED

- quarter_bundles.csv — 64 rows.

## WHAT YOU NEED TO DO

- Read the register against the rules.
- Prepare a filed index of documents that can go into the bundle.
- Prepare a gap list: unfiled, wrong period, or approval problems, each with the reason.
- Put both into q3_bundle_index.xlsx.
- Write a short note: documents read, filed, missing from the bundle, and what you need from Raka.

## REVIEW RULES

- Quarter under review: 2026-07, 2026-08, and 2026-09. A period_month outside the quarter is an exception.
- bundle_status must be Filed or Unfiled. Any other value is an exception.
- A Filed row needs a filed_date inside its own period month plus October 2026. Anything later is an exception.
- owner must match the staff roster in the reference. An unknown owner is an exception.
- approval_status may be Approved or Pending. A Filed row marked Pending is an exception.
- Do not reject a document. List it as a gap and say why.

## DELIVERABLE

- filed index, inside q3_bundle_index.xlsx
- gap list with reasons, inside q3_bundle_index.xlsx
- q3_bundle_index.xlsx
- a short readiness note for the board pack

## QUALITY CHECK BEFORE DELIVERY

- Index counts agree with the register row count.
- Every gap names the field that fails.
- Document references are copied exactly, no digits moved.
- Blank filed dates stay blank.
- The note answers the request and a colleague can see the next action.

## REMOTE WORK SKILL BEING PRACTICED

Documentation bundling and indexing
