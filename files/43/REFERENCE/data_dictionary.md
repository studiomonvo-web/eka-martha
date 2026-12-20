# Data dictionary

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

Use these definitions as the client stated them. Do not invent extra fields.

## cash_advances.csv

| column_name | data_type | meaning | allowed_values | validation_rule |
|---|---|---|---|---|
| advance_id | text | advance id |  |  |
| staff_name | text | staff who took the advance |  |  |
| department | text | department |  |  |
| advance_date | date | date the advance was issued | 1-20 October 2026 |  |
| advance_amount | number | amount advanced |  |  |
| settled_amount | number | amount settled back |  |  |
| settlement_date | date | date of settlement | by 31 October 2026 |  |
| receipt_count | number | receipts attached |  |  |
| settlement_status | text | settlement status | Settled, Partly Settled, Open |  |
