# Submission Guide

## 1. Make genuine commits
Build the project in stages. Create the folder, then commit after each real step. Suggested order (one commit each):
1. Initial Node.js project setup (`npm init`, install packages, .gitignore)
2. Created Express server
3. Added MongoDB database connection
4. Created task Mongoose model
5. Added task routes
6. Implemented create task API
7. Implemented get all tasks API
8. Implemented get single task API
9. Implemented update task API
10. Implemented delete task API
11. Added input validation
12. Added centralised error handling
13. Implemented search and filtering
14. Added sorting functionality
15. Implemented task statistics
16. Added Postman collection
17. Updated README documentation

Tip: the final files contain everything. To get real history, create each file with only the part for that step (for example, only the `createTask` function), test it, commit, then add the next part.
Commit command: `git add .` then `git commit -m "Created Express server"`.

## 2. GitHub
1. github.com → New repository → name `task-management-system` → Public → no README.
2. In the project folder:
```
git init
git add .
git commit -m "Initial Node.js project setup"
git branch -M main
git remote add origin https://github.com/pooja2007m21-creator/task-management-system.git
git push -u origin main
```
3. **Confirm `.env` is not uploaded:** open the repo on GitHub; `.env` must not be listed (only `.env.example`). If it was committed by mistake, run `git rm --cached .env`, commit, push, and change your Atlas database password.

## 3. Deploy on Render
1. render.com → sign in with GitHub → **New → Web Service** → select your repo.
2. Settings: Runtime **Node**, Build Command `npm install`, Start Command `npm start`.
3. **Environment** → add `MONGO_URI` (your Atlas string). Do not add PORT; Render sets it.
4. In Atlas **Network Access**, allow `0.0.0.0/0` so Render can connect.
5. Click **Create Web Service**. After the build, copy your URL (`https://....onrender.com`).
6. Open the URL in a browser: you should see the health message. Free services sleep when idle, so the first request can take about a minute.
7. In Postman, change `baseUrl` to the live URL and run the whole collection.

(Railway works similarly: New Project → Deploy from GitHub → add `MONGO_URI` variable.)

## 4. Testing checklist (use Postman)
- Health check returns the message.
- Create task → 201; restart the server and Get All → task is still there.
- Get single, Update (PATCH), Delete all work; deleting twice gives 404.
- Blank/missing title, bad status, bad priority, bad date → 400.
- Invalid ID → 400; valid-format missing ID → 404.
- Search `node` (also `NODE`), status filter, priority filter, sorts, combined filters.
- Stats match the real number of tasks.
- Check the `createdAt` and `updatedAt` fields change correctly.

## 5. Why `.gitignore` and environment variables matter
`.env` holds your database password. Anything pushed to GitHub is public, so `.env` and `node_modules/` are listed in `.gitignore`. The code reads secrets with `process.env`, so nothing secret is in the source.
