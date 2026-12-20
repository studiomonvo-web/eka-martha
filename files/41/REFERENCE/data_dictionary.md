# Data dictionary

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

Use these definitions as the client stated them. Do not invent extra fields.

## supplier_statements.csv

| column_name | data_type | meaning | allowed_values | validation_rule |
|---|---|---|---|---|
| statement_id | text | statement id |  |  |
| supplier | text | supplier name |  |  |
| statement_no | text | supplier statement number | unique in file |  |
| invoice_no | text | supplier invoice number | unique in file |  |
| ledger_amount | number | amount per the payable ledger |  |  |
| statement_amount | number | amount per the supplier statement | must equal ledger_amount |  |
| statement_date | date | date printed on the statement | October 2026 |  |
| ledger_status | text | ledger posting status | Posted, Cleared |  |
| supplier_account | text | supplier bank account |  |  |
