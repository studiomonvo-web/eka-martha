# Data dictionary

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

Use these definitions as the client stated them. Do not invent extra fields.

## donation_pledges.csv

| column_name | data_type | meaning | allowed_values | validation_rule |
|---|---|---|---|---|
| pledge_id | text | pledge id |  |  |
| donor_name | text | donor |  |  |
| pledge_date | date | date the pledge was made | 2026 |  |
| pledged_amount | number | amount pledged |  |  |
| received_amount | number | amount received so far |  |  |
| last_receipt_date | date | date of the last receipt |  |  |
| installments_paid | number | installments received |  |  |
| installments_promised | number | installments promised |  |  |
| fund | text | restricted fund |  |  |
| pledge_status | text | pledge status | Fulfilled, In Progress, Not Started |  |
