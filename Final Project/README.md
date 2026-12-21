# School / College Attendance Management System (AMS)

**Academic project:** Deepika and Cyathrin — CSE 220, Principles of Software Engineering.

A full-stack academic demonstration source package implementing the 15 planned user stories. React (Vite) frontend, Express API and MongoDB/Mongoose database. Three role-based workspaces; server-side permissions; passwords hashed with bcrypt; opaque, revocable sessions stored in MongoDB and sent as HttpOnly cookies. No JWT in local storage.

## 1. Windows setup (PowerShell in VS Code)

Install a supported Node.js LTS (22.12+ or newer supported LTS), MongoDB Community Server as a Windows service, MongoDB Compass and VS Code. Git is optional until submission. Extract the ZIP, open the `AMS-Final-Project` folder in VS Code (the folder containing `package.json`), then open Terminal.

```powershell
node -v
npm -v
Copy-Item .env.example .env
npm install
```

The `.env` file is local and excluded from Git. Its defaults use database `amsdb`, backend port 5000 and frontend port 5173. If MongoDB is not running, open Windows Services (`services.msc`) and start MongoDB, or run `Start-Service MongoDB` in an administrator PowerShell. Compass connects to `mongodb://127.0.0.1:27017`. Do not install only Compass: it is a viewer, not the database server.

```powershell
npm run seed
npm run dev
```

Open **http://localhost:5173** in your browser. Keep the terminal running. Stop it with Ctrl+C. Seed creates sample accounts, subjects, classes and attendance. Re-running seed will not reset existing passwords or overwrite records. Use a separate local database for this project and no real student data.

### Demo accounts

| Role | Email | Initial password |
|---|---|---|
| Administrator | admin@ams.example | Demo@12345 |
| Teacher | teacher@ams.example | Demo@12345 |
| Student | student@ams.example | Demo@12345 |

Choose the matching role in the login form. The password is set by DEMO_PASSWORD at first seed; change it for anything beyond a local demonstration. Teacher T001 is assigned CSE-1 / OOP and CN. Student S001 has five sample OOP sessions (3 Present, 1 Absent, 1 Late), giving 80% if Late counts as attended. Dec 7, 2026 has sample records; Dec 6 has none. CN has no records. Use a new date such as 2026-12-15 for marking a sheet; repeating that date/class/subject is rejected. If a demo has modified data, use new IDs/dates rather than claiming the original expected counts.

## 2. How to use the application

1. Register a new student using a new ID (e.g., S004), email and class. Login is blocked until approval.
2. Sign in as Admin. Students: approve the registration, view/add/edit/remove accounts. Removal deactivates the account and preserves historical records. Teachers: create or edit a teacher and assign class/subject pairs. Classes & subjects: create or edit subjects/classes; organize membership through student records and teacher assignments.
3. Sign in as Teacher. Mark attendance: select assigned class, subject and a new date, load students, mark each Present/Absent/Late and save. View class attendance by date. Review history using filters. Generate and export PDF/CSV reports.
4. Sign in as Student. View personal attendance by subject, filter history, check percentage and requirement status. Update profile/password. Logout invalidates the active server-side session.
5. Admin can also generate/export reports. Students cannot call report/admin APIs. Teacher queries are restricted to assigned class/subject pairs.

## 3. Design and data decisions

The eight conceptual UML classes are User, Student, Teacher, Admin, Class, Subject, Attendance, Report. Implementation maps User/Student/Teacher/Admin to one users collection with role-specific fields; Class maps to classrooms, Subject to subjects, and Attendance to attendance sheets with per-student records. Reports are generated on demand, not saved as separate documents. Sessions are technical records, not additional domain actors. A unique index on class + subject + date makes a sheet atomic and prevents duplicate sessions; this assumes one session per class/subject/day. Teacher assignments include both class and subject. Student codes remain stable and attendance is preserved when accounts are removed. This academic implementation uses a configurable 75% threshold and counts Late as attended by default. Set ATTENDANCE_MINIMUM and COUNT_LATE_AS_PRESENT in .env if your institution uses a different rule; restart the backend. Zero classes returns no percentage, not 0%.

## 4. Test the actual system

```powershell
npm test
```

The included eight unit tests cover calculation, threshold, empty records, date validity, unique roster validation, CSV escaping and account validation. The source package's unit tests ran successfully in the creation environment; run them again on your computer.

With MongoDB seeded and `npm run dev` running, open a **second** terminal in the same folder:

```powershell
npm run test:system
```

The optional system smoke script runs API checks for all 15 user stories against your local application and creates unique QA records. Use a demo database only. It stops at the first failed check and prints observed results. It deactivates its QA accounts after successful execution; the QA class/attendance remains for evidence. It is not a replacement for the detailed workbook or browser/usability tests. If you have changed the seeded admin password, set DEMO_PASSWORD to its current value before running. For manual testing and screenshots see `docs/FINAL-TESTING.md`.

## 5. Final deliverables

The `docs/` folder contains copies of your current presentation, test workbook, usability plan and the 20-page diagram file if available from the previous materials. The documents are unchanged templates: update actual results, screenshots and application URL after you run the system. Add screenshots of the implemented application to the demo slide. Upload the completed workbook to OneDrive and refresh the PowerPoint link if necessary.

## 6. GitHub submission

Create a new GitHub repository for the source (keep it separate from the diagram repository). Do not upload `.env`, node_modules, real student records or passwords. After `npm install`, commit the generated package-lock.json. In the project terminal:

```powershell
git init
git add .
git commit -m "Implement AMS final project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/AMS-Final-Project.git
git push -u origin main
```

Replace the remote URL with your own empty repository URL. A GitHub repo stores code; it does not itself host the working MERN application. For a classroom demo, run locally on your computer. `npm run build` and `npm start` serve the built React frontend and API on port 5000; set APP_ORIGIN to http://localhost:5000 for local build preview (keep NODE_ENV=development). A public deployment needs HTTPS, secure environment variables, a protected MongoDB instance, private demo data, proper access controls, backups, monitoring and additional security review. Do not deploy the demo credentials publicly.

## Troubleshooting

- npm not recognized: install Node.js and reopen VS Code.
- ECONNREFUSED 127.0.0.1:27017: start MongoDB Server (not just Compass).
- Port already in use: stop the other process using port 5000 or 5173. The Vite proxy assumes port 5000.
- Login says awaiting approval: approve the student as Admin.
- Duplicate attendance: choose a different class/subject/date combination. The system deliberately rejects duplicates.
- If npm install fails, verify internet and registry connectivity. No node_modules are included in this ZIP.

## Verification scope

Source syntax and eight unit tests were checked when the package was created. The environment had no working npm registry connection or MongoDB server, so dependencies could not be installed, the React build was not run, and live browser/API tests were not executed here. Run the commands above to verify your actual implementation. Do not report unobserved tests as passed.
