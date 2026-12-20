# Expense category mapping cleanup

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

An old system exported expenses with inconsistent category words. The report needs one agreed list. The manager wants the mapping done carefully, with anything unclear left for a person.

## CLIENT REQUEST

Raka wrote: "Map these to our agreed categories. Where a word is clear, map it. Where it is not, leave it and note why. Do not guess and do not change an amount."

## FILES PROVIDED

- raw_expenses.csv — 140 rows.

## WHAT YOU NEED TO DO

- Read each raw category.
- Map clear ones to the agreed list with a confidence.
- Leave unclear ones blank with a note.
- Put it in category_mapping.xlsx.
- Write a short note: rows read, mapped, left for a person.

## REVIEW RULES

- Agreed categories: Office Supplies; Utilities; Programme Materials; Transport; Maintenance; Communication; Hospitality; Professional Services.
- A mapping must be one of the agreed categories. Blank is allowed where a word is unclear.
- confidence is High, Medium, or Low. Low means a person should look.
- Do not change an amount.
- A raw_category that fits more than one agreed category is left blank with a note.

## DELIVERABLE

- mapping table
- left-for-a-person list
- category_mapping.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Only agreed categories are used.
- Low confidence is marked, not hidden.
- Amounts are copied exactly.
- Unclear words are left blank, not guessed.
- The note says how many need a person.

## REMOTE WORK SKILL BEING PRACTICED

Mapping messy category words to one agreed list without changing what the money means.
