This is my Fullstack course final project. 
The project´s structure was created using the command npx create-next-app@latest frontend
and the initial configuration was completed and adjusted as needed.

JustNotes/
│
├── backend/
│   └── supabase/
│       └── schema.sql
│
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.js
│   │   ├── login/
│   │   │   └── page.js
│   │   ├── register/
│   │   │   └── page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   │
│   ├── lib/
│   │   └── supabase/
│   │       ├── client.js
│   │       ├── server.js
│   │       └── proxy.js
│   │
│   ├── public/
│   ├── proxy.js
│   ├── .env.local
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
└── .git/

JustNotes Development Plan

Project Setup:
- Set up of Next.js and React
- Creation of the Home, Login, and Register pages
- Installing the Supabase libraries
- Creation of client.js, server.js and proxy.js
- Set up the notes table and Row Level Security(RLS) in Supabase

Backend Configuration
- Add schema.sql (includes SQL code for database)
- Connecting to Supabase

User 
- Implement user registration
- Implement Login
- Implement Logout

Dashboard
- Display of notes
- Add welcome message
- Add button to create new notes

CRUD
- Create a note operation
- Read operation
- Update operation
- Delete operation

Styling
- Design the user interface
- Add success and error messages to provide feedback to users

Test
- Testing user registration
- Test all CRUD operations
- Deploy the application