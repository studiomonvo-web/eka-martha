# Data dictionary

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

Use these definitions as the client stated them. Do not invent extra fields.

## tuition_receipts.csv

| column_name | data_type | meaning | allowed_values | validation_rule |
|---|---|---|---|---|
| receipt_id | text | receipt id |  |  |
| receipt_date | date | date of the receipt | October 2026 |  |
| student_class | text | class of the student |  |  |
| payer_name | text | person who paid |  |  |
| amount | number | tuition amount | must be on the fee list |  |
| payment_method | text | how it was paid | Cash, Transfer, Debit Card, Virtual Account |  |
| receipt_no | text | receipt number | unique in file |  |
| deposit_ref | text | bank deposit reference | required |  |
| ledger_status | text | ledger status | Recorded, Held |  |
