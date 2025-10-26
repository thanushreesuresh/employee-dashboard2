# Employee Dashboard (React)

This is a small React app (Vite) that implements an Employee Dashboard fetching data from an external API and an Employee Form.

Features
- Navbar with Home and Employee Form links
- Home / Dashboard fetches users from https://jsonplaceholder.typicode.com/users and displays id, name, email
- Employee Form with fields: Name, Designation, Location, Salary (local-only, does not POST)
- Routing implemented with react-router-dom
- Styling via Bootstrap CDN

How to run locally

1. Install dependencies

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev
```

The app will be available at the URL printed by Vite (usually http://localhost:5173).

Submitting to GitHub

1. Initialize a repo (if not already):

```powershell
git init
git add .
git commit -m "Initial commit: Employee Dashboard"
```

2. Create a GitHub repository and push (example):

```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

What to submit
- The GitHub repository link containing this project.
