# Assignment 10

Each question has its own `db.json` and JSON Server port. Install the development tools and start all six APIs from this folder:

```sh
npm install
npm start
```

Q7 is a standalone React application with its own dependencies and JSON Server. From `Q7_StudentResultManagement`, run `npm install` and then `npm start` to start the API and app together.

| Question | Data file | Port | API |
| --- | --- | ---: | --- |
| Q1 - Live Search | `Q1_LiveSearch/db.json` | 3001 | `/products` |
| Q2 - Employee Dashboard | `Q2_EmployeeDashboard/db.json` | 3002 | `/employees` |
| Q3 - Task Manager | `Q3_TaskManager/db.json` | 3003 | `/tasks` |
| Q4 - Multi-API Dashboard | `Q4_MultiApiDashboard/db.json` | 3004 | `/users`, `/orders`, `/products` |
| Q5 - Timetable Viewer | `Q5_TimetableViewer/db.json` | 3005 | `/timetable` |
| Q6 - User Registration | `Q6_UserRegistration/db.json` | 3006 | `/users` |
| Q7 - Student Result Management | `Q7_StudentResultManagement/db.json` | 3007 | `/students` |

Open `index.html` in a browser to choose an exercise. Keep the JSON Server processes running while using the pages. Each page only sends API requests to the server backed by its own question's data file.
