# Student Result Management

A React app for creating, viewing, editing, and deleting student results using `useState`, Fetch, and JSON Server. Student data includes name, section, marks, and grade.

## Run locally

```sh
npm install
npm start
```

This starts the Vite app at `http://localhost:5173` and JSON Server at `http://localhost:3007`. Keep both running while using the app. The API is available at `http://localhost:3007/students`.

Use **Load students** to fetch or refresh the list. Add, edit, and delete requests show a confirmation alert; load the list again to see the updated records. The app deliberately fetches only after user actions and does not use `useEffect`.
