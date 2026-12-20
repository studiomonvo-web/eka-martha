# Data dictionary

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

Use these definitions as the client stated them. Do not invent extra fields.

## quarter_bundles.csv

| column_name | data_type | meaning | allowed_values | validation_rule |
|---|---|---|---|---|
| bundle_id | text | bundle row id |  |  |
| document_type | text | type of document |  |  |
| document_ref | text | document reference | unique in file |  |
| period_month | text | month the document belongs to | 2026-07, 2026-08, 2026-09 |  |
| filed_date | date | date the document was filed | period month to October 2026 |  |
| owner | text | staff responsible |  |  |
| approval_status | text | approval status | Approved, Pending |  |
| bundle_status | text | filing status | Filed, Unfiled |  |
