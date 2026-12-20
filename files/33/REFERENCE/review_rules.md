# Three-way match: PO, receipt, invoice

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Purchases are meant to match in three places: the purchase order, the goods receipt, and the invoice. The manager wants any three-way break found before the invoice is paid.

## CLIENT REQUEST

Raka wrote: "Match the three documents on every line. Quantity and price have to agree. List every break with the document that does not fit — do not pay past a break."

## FILES PROVIDED

- three_way.csv — 100 rows.

## WHAT YOU NEED TO DO

- Compare the three quantities on each line.
- Recompute invoice_amount.
- Flag missing receipts and over-orders.
- Put it in three_way_match.xlsx.
- Write a short note with the value on hold.

## REVIEW RULES

- po_qty, grn_qty, and invoice_qty must all agree on a clean line.
- invoice_amount must equal invoice_qty times unit_price.
- A missing grn_no means the goods were not received — do not pay.
- A quantity over the PO is a break.
- Do not change a quantity. Hold the line.

## DELIVERABLE

- matched lines
- break list
- three_way_match.xlsx
- a short note with the value on hold

## QUALITY CHECK BEFORE DELIVERY

- All three quantities are compared.
- Invoice amounts are recomputed.
- Over-orders are shown against the PO.
- Documents are copied exactly.
- The note states the value on hold.

## REMOTE WORK SKILL BEING PRACTICED

Matching order, goods receipt, and invoice so nothing is paid beyond what was ordered and received.
