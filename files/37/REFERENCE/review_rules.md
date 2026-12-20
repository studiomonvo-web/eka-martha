# Approval trail review

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Every payment is meant to be approved by someone other than the person who raised it, and above a threshold by a senior approver. The manager wants the trail checked against the rule.

## CLIENT REQUEST

Raka wrote: "Check the approvals. The approver must not be the person who submitted it, and anything over 5000000 needs a senior. Tell me where the trail breaks."

## FILES PROVIDED

- approval_log.csv — 110 rows.

## WHAT YOU NEED TO DO

- Compare the submitter and the approver.
- Apply the senior-approver threshold.
- Check the approval date.
- Compare the stated segregation_ok with your result.
- Put it in approval_review.xlsx with a short note.

## REVIEW RULES

- submitted_by and approved_by must be different people.
- Amounts of 5000000 or more need a senior approver from the reference list.
- approved_at must be on or before the payment date recorded in the period.
- approval_status must be Approved before payment.
- segregation_ok as written must agree with the rule applied.
- Do not approve anything. Report the breaks.

## DELIVERABLE

- checked trail
- break list
- approval_review.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Self-approvals are named.
- The senior threshold is applied from the reference.
- Dates are compared correctly.
- Stated and applied segregation are compared.
- The note names the breaks and the next action.

## REMOTE WORK SKILL BEING PRACTICED

Reading who approved what, and finding approvals that are late, missing, or by the wrong person.
