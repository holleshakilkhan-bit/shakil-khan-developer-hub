# SHAKIL KHAN – DEVELOPER HUB — বাংলা Setup Guide

## ফোনে এখনই দেখো
`shakil-khan-developer-hub-preview.html` ফাইলটা ফোনের browser-এ খোলো। সব module, dark/light, add/delete/check কাজ করবে। Data ফোনের localStorage-এ save হয়। সংখ্যাগুলো DEMO DATA।

## কম্পিউটারে Full App চালু
1. Node.js 20+ আর PostgreSQL install করো।
2. `backend/.env.example` copy করে `backend/.env` বানাও, নিজের DATABASE_URL আর JWT_SECRET বসাও (কাউকে পাঠিয়ো না)।
3. Backend: `cd backend && npm install && npx prisma migrate dev && npm run dev` (port 4000)
4. Frontend: `cd frontend && npm install && npm run dev` (port 5173)
5. Browser-এ http://localhost:5173 খোলো।

## Modules
Dashboard, Workspace (projects/tasks/notes/calendar), Studio (frontend/backend/snippets), AI Lab (prompts/debug/ideas), Database (schema/SQL/API docs), DevOps (GitHub/testing/deploy), Learning (roadmap/progress).

## সতর্কতা
.env কখনো GitHub-এ upload কোরো না। Production-এ strong JWT_SECRET ব্যবহার করো। Backup নিয়মিত রাখো।
