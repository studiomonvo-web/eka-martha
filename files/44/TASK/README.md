# Donation pledge and receipt tracking

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The community programme runs on pledged donations paid in installments. Some pledges stall, some are over-received against their schedule, and the record drifts between the pledge book and the bank. Raka Firmansyah wants one clean picture before the donor thank-you letters go out.

## CLIENT REQUEST

Raka wrote: "Please read the pledge book against what we actually received. List every pledge that is behind schedule, every row where the numbers do not agree, and the total received per fund. Do not write a thank-you amount you cannot support from the file."

## FILES PROVIDED

- donation_pledges.csv — 88 rows.

## WHAT YOU NEED TO DO

- Read each pledge against the rules.
- Prepare a list of pledges on schedule or fulfilled.
- Prepare a follow-up list: behind schedule, inconsistent, or invalid, each with the reason.
- Total received per fund.
- Put everything into pledge_tracking.xlsx and write a short note.

## REVIEW RULES

- pledge_date must be a valid date in 2026. An impossible date is an exception.
- received_amount must equal installments_paid times the per-installment share of pledged_amount. A difference is an exception.
- installments_paid must not exceed installments_promised.
- pledge_status must be Fulfilled, In Progress, or Not Started. Any other value is an exception.
- fund must match the fund list in the reference. An unknown fund is an exception.
- Do not change a received amount. Report the difference.

## DELIVERABLE

- on-schedule and fulfilled list, inside pledge_tracking.xlsx
- follow-up list with reasons, inside pledge_tracking.xlsx
- received totals per fund, inside pledge_tracking.xlsx
- pledge_tracking.xlsx and a short note

## QUALITY CHECK BEFORE DELIVERY

- Fund totals foot to the sum of received_amount.
- Every exception points at a field in the file.
- Donor names are copied exactly.
- Blank receipt dates stay blank. Do not invent one.
- The note answers the request and a colleague can see the next action.

## REMOTE WORK SKILL BEING PRACTICED

Pledge tracking and follow-up listing
