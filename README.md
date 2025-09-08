# Traders@BPHC

A basic full-stack website for the Traders@BPHC club for the round 2 induction task.

## Features
- Responsive frontend with navigation and dark mode toggle
- Events and members fetched dynamically from backend APIs
- Contact form with data stored in local .json file
- Admin protected http authentication for new events

## Technologies Used
- Frontend: HTML, CSS, JS
- Backend: Node.js with Express
- Data storage: .json files in backend

## Setup instructions 

### Frontend:
- Frontend files are located in the frontend folder.
- No extra setup required.

### Backend:
- Ensure node.js is installed.
- Install dependencies in the backend folder in your terminal
   - npm install express
   - (opt.) npm install cors


The server runs on `http://localhost:3000/` by default and serves the frontend and API endpoints.

## API Endpoints          

GET /events --> Returns JSON array of all events      
GET /members --> Returns JSON array of all members
POST /contact --> Receives contact form submissions and saves data in contacts.json
POST /events --> Adds a new event to events.json --> Security: Basic Auth (admin:password)

## Additional Notes

- Contact form submissions are appended to `contacts.json`.
- Basic HTTP authentication protects sensitive routes.
- JSON data files reside inside the `backend` folder.
- Frontend dynamically fetches data from backend APIs for events and members.
