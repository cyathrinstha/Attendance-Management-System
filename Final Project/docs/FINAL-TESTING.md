# Final project testing and demonstration guide

Use a local MongoDB demo database. Start the application, sign in with each role, and gather evidence. Keep the existing Excel test workbook structure. Record **observed actual results** and select Pass/Fail/Blocked; do not fill results by copying expected outcomes. The optional API smoke script checks the 15 workflows but does not execute all 73 detailed workbook steps or test usability.

| User story | Demonstration / expected outcome | Evidence |
|---|---|---|
| US-01 Registration | Register S004 with a unique email and valid class; pending approval; duplicate rejected | Registration confirmation |
| US-02 Student login | Approved student logs in, wrong password rejected | Student dashboard and error |
| US-03 Teacher login | Correct role reaches teacher dashboard; wrong role rejected | Teacher dashboard |
| US-04 Admin login | Correct role reaches admin dashboard; student cannot access admin API | Admin dashboard and access denied |
| US-05 Profile | Update name/email and change password with current password; invalid email rejected | Profile confirmation |
| US-06 Logout | Logout then verify a protected request returns 401 | Sign-in page; API response |
| US-07 Students | Add, view, edit, approve, deactivate sample student; duplicate ID rejected | Student list |
| US-08 Teachers | Add/edit teacher, assign class + subject, deactivate test teacher; invalid assignment rejected | Teacher management |
| US-09 Classes | Create/update a class with subject, organize student/teacher membership; blank name rejected | Class list |
| US-10 Mark attendance | Select assigned class/subject/date; mark every student and save; duplicate rejected | Attendance form and success message |
| US-11 View attendance | Student sees personal OOP records; CN empty | Personal attendance |
| US-12 Class attendance | Teacher views CSE-1, Dec 7; unassigned class denied | Class sheet |
| US-13 History | Valid filters return records; reversed dates rejected | Filtered history |
| US-14 Percentage | S001 seeded OOP: 3 present + 1 late + 1 absent = 80%; no-record subject has no percentage | Percentage view |
| US-15 Reports | Teacher/Admin generates matching report, downloads PDF/CSV; empty results cannot export | Report preview, files |

For an independent 8/10 example, create ten sessions for a test student, eight attended and two absent. Record actual calculation; do not change other test records just to force a Pass. If test data in the workbook differs from the seed, set up the required preconditions or document the adjustment. Remove/deactivate throwaway accounts only after completing related tests. Use mock data rather than real student records.

## Evidence for PPT and final report

Capture login, registration, admin dashboard, student management, teacher management, classes, teacher attendance marking, class attendance, student attendance and percentage, history, profile, PDF/CSV report, MongoDB Compass collections, unit-test terminal output, system-test terminal output, actual workbook and usability feedback. Add real images to the existing Working System Demonstration slide; keep UML and Trello links. Update the workbook link if it changes. Revise the conclusion to state what actually worked, and mention remaining defects.

## Usability and acceptance

Use the existing usability plan with the running website. Invite two students, two teachers and two administrators (or agreed role-playing participants). Ask each to perform only their assigned role tasks without hints. Record completion, time, errors, assistance, and 1–5 ease-of-use rating. Calculate unassisted completion = completed without help / attempted tasks × 100. Proposed targets: at least 80% unassisted and mean rating ≥4/5. Functional acceptance: all required cases pass, no unresolved high/critical defects, role restrictions work, data persists after restarting. These are criteria, not observed results. Do not invent participant feedback.

## Demo order

Open Trello, show the 15 stories and story points; show wireframes and UML; launch AMS, show Admin then Teacher then Student; show MongoDB Compass and exported report; show unit/system results and Excel; summarize real usability feedback and conclude.
