# Timesheet to payroll cross-check

SYNTHETIC TRAINING DATA
FOR REMOTE WORK PRACTICE ONLY

Yayasan Mentari Nusantara, the people named in these files, and the figures are fictional. Nothing here is taken from a real employer, school, bank, or client.

## PROJECT CONTEXT

Part-time staff are paid from their timesheets. The payroll file was built by hand. The manager wants the two tied together before the transfers go out.

## CLIENT REQUEST

Raka wrote: "Check the pay against the timesheets. Days paid must match days worked, and the gross and net must add up. Tell me who to correct before I transfer."

## FILES PROVIDED

- timesheet_payroll.csv — 96 rows.

## WHAT YOU NEED TO DO

- Recompute gross and net.
- Compare timesheet_days with days_worked.
- Flag blank rates and deductions over gross.
- Put it in payroll_check.xlsx.
- Write a short note naming who to correct.

## REVIEW RULES

- gross_pay must equal days_worked times daily_rate.
- net_pay must equal gross_pay minus deductions.
- timesheet_days must equal days_worked. A difference is a correction.
- daily_rate must not be blank.
- deductions must not exceed gross_pay.
- Do not change a rate. Report the row.

## DELIVERABLE

- checked payroll
- correction list
- payroll_check.xlsx
- a short note

## QUALITY CHECK BEFORE DELIVERY

- Gross and net are recomputed.
- Timesheet differences are shown with direction.
- Rates are copied as written.
- No rate is changed.
- The note names each person to correct.

## REMOTE WORK SKILL BEING PRACTICED

Tying timesheets to pay so nobody is paid for days the sheet does not show.
