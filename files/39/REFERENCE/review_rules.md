# Document filing index

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Documents come in from several offices and are named by hand. Nothing can be found quickly. The manager wants one index that lists every document with its type, its reference, and where it is.

## CLIENT REQUEST

Raka wrote: "Make one index of these documents. Each one needs a type, a reference, and a status of Filed or Unfiled. Tell me what is still unfiled."

## FILES PROVIDED

- document_index.csv — 130 rows.

## WHAT YOU NEED TO DO

- Read each document.
- Check the type against the list.
- Find rows with no reference.
- List the unfiled documents.
- Put the index and the gap list in document_index_review.xlsx with a short note.

## REVIEW RULES

- doc_type must be one of: Invoice, Receipt, Bank Statement, Approval, Tax Document, Contract.
- related_ref must not be blank.
- status is Filed or Unfiled. An Unfiled document may have a blank file_path.
- retention_years is a whole number from 3 to 10.
- doc_id must be unique.
- Do not invent a file path.

## DELIVERABLE

- clean index
- gap list
- document_index_review.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Only agreed document types remain.
- No file path is invented.
- Duplicate ids are found.
- References are copied exactly.
- The note lists the unfiled documents.

## REMOTE WORK SKILL BEING PRACTICED

Building a filing index so every document can be found by its reference.
