# Cash advance settlement review

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## REVIEW RULES

- Advances were issued 1 to 20 October 2026; settlements were due by 31 October 2026.
- settled_amount must not exceed advance_amount. A larger settlement is an exception.
- settlement_status must be Settled, Partly Settled, or Open. Any other value is an exception.
- A row marked Settled must have settled_amount equal to advance_amount. A short settlement on a Settled row is an exception.
- A settled row needs a settlement_date and at least one receipt. A settlement_date outside October is an exception.
- Do not assume a receipt exists. Work from the file.
