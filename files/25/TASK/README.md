# Aged receivables follow-up

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The foundation invoices partners and schools for training and programme fees. Some money is late. The manager wants the overdue list aged and ranked so the follow-ups go out in the right order.

## CLIENT REQUEST

Raka wrote: "Read the receivables as at 3 October. Age every open invoice, rank the follow-ups, and give me the list with who to contact. Do not write off anything."

## FILES PROVIDED

- receivables.csv — 96 rows.

## WHAT YOU NEED TO DO

- Compute outstanding for each open invoice.
- Age it from the due date to 3 October.
- Rank the follow-ups.
- Put it in receivables_ageing.xlsx.
- Write a short note: total outstanding and the top follow-ups.

## REVIEW RULES

- As at 3 October 2026, age each invoice from its due_date: Current, 1-30, 31-60, or 61+ days.
- status may be Open, Partly paid, or Paid. A Paid invoice is not aged.
- Outstanding = amount minus amount_received. A negative outstanding is an exception.
- An invoice with no contact is still listed, with the contact left blank.
- Rank follow-ups: 61+ first, then 31-60, then 1-30.
- Do not write off any invoice.

## DELIVERABLE

- ageing schedule
- ranked follow-up list
- receivables_ageing.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Aging buckets foot to the total outstanding.
- Part payments are shown, not hidden.
- Contacts are copied as written.
- No invoice is written off.
- The note names the top follow-ups and the next action.

## REMOTE WORK SKILL BEING PRACTICED

Aging what customers still owe and deciding, from the row itself, who gets chased first.
