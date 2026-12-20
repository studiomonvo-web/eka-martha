# Fixed asset register tidy-up

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

The asset register has grown by copying old rows. Some asset ids repeat, some items have no location, and the condition words are inconsistent. The manager wants one clean register.

## CLIENT REQUEST

Raka wrote: "Tidy the register. One row per asset, a location on everything, and the condition words brought to the agreed list. Tell me what you could not fix from the file alone."

## FILES PROVIDED

- asset_register.csv — 86 rows.

## WHAT YOU NEED TO DO

- Find repeated asset ids.
- Find rows with no location.
- List condition words outside the agreed list.
- Check the Disposed rule.
- Put the clean register and the issues in asset_register_review.xlsx with a short note.

## REVIEW RULES

- category must be one of: Furniture, IT Equipment, Vehicle, Building, Small Tools.
- condition must be one of: New, Good, Fair, Poor, Disposed.
- asset_id must be unique. A repeat is an exception.
- location must not be blank.
- status is In use, Stored, or Disposed. A Disposed asset must have condition Disposed.
- cost must be a positive whole number in IDR.

## DELIVERABLE

- clean register
- issues list
- asset_register_review.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- One row per asset id.
- No invented locations.
- Only agreed category and condition words remain.
- Costs are positive whole numbers.
- The note lists what cannot be fixed from the file.

## REMOTE WORK SKILL BEING PRACTICED

Cleaning an asset register so every item has a home, a value, and a state that follows the rules.
