# QueueLess (MERN)
MongoDB, Express, React and Node.js, with Socket.IO for live updates.

## Run
1. Install Node.js 22.13 or newer.
2. Get a MongoDB connection string (a free MongoDB Atlas cluster, or MongoDB installed locally).
3. Set it in the terminal.
   macOS/Linux: export MONGODB_URI="your-string"
   PowerShell:  $env:MONGODB_URI="your-string"
4. npm install, npm run build, npm run seed (sample data), npm start

Patient page: http://localhost:3000   Staff: http://localhost:3000/staff (PIN 1234)
Set ANTHROPIC_API_KEY (paid) for AI chat and summaries.

## Deploy on Render
Build: npm install && npm run build && npm run seed
Start: npm start
Variables: MONGODB_URI, STAFF_PIN, TZ=Asia/Kolkata, ANTHROPIC_API_KEY (optional).
In Atlas, allow Render to connect under Network Access.
Never put passwords or keys in GitHub.
