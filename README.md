# ServeEase

ServeEase is a home-services booking platform that connects customers with
local professionals for electrical work, plumbing, cleaning, appliance repair,
painting, and garden care.

> **Project status:** interactive frontend prototype.
> The role-based dashboards and booking flows are implemented in React and run
> on in-memory mock data. The Spring Boot backend and PostgreSQL database are
> planned but not connected yet.

## Current Features

### Public site

- Landing page with service catalogue, search, and category filters.
- Provider showcase, platform stats, booking workflow overview, FAQ, and
  contact form preview.
- Preview booking modal for selecting a time slot, address, and notes.
- Preview login and registration flow (`/login`), including provider signup
  with identity document and trade certificate uploads.

### Customer dashboard (`/customer`)

- Overview, service browsing, provider directory, booking list, and booking
  detail view.
- Create booking requests, cancel eligible bookings, and follow status history.
- File complaints for bookings and leave or delete reviews for completed
  bookings.
- Notifications with read/dismiss actions.
- Profile settings with editable details and profile photo upload.

### Provider dashboard (`/provider`)

- Overview with requests, visits, earnings preview, and average rating.
- Manage services: create, edit, toggle active status, delete, and upload
  service photos.
- Handle requests: accept, decline, start work, complete work, or cancel an
  accepted booking.
- Weekly availability grid (`06:00`–`18:00`) with toggleable slots and away
  mode.
- Reviews with provider replies, notifications, and profile settings with
  profile photo upload.

### Admin dashboard (`/admin`)

- Platform overview, customer list, and provider list with active/inactive
  toggles.
- Provider approvals: review uploaded identity documents and trade
  certificates before approving or rejecting an application.
- Manage service categories with descriptions and category photos.
- Handle complaints by updating status and adding an admin note.
- Notifications and admin profile settings with profile photo upload.

## Technology Stack

### Implemented

- **Frontend:** React 19, Vite 8, Tailwind CSS 4, React Router 7, Axios
- **State and data:** React Context providers and local mock data
- **Linting:** Oxlint

### Planned

- **Backend:** Java 21, Spring Boot, Spring Security
- **Database:** PostgreSQL 16
- **Persistence and migrations:** Spring Data JPA, Hibernate, Flyway
- **Authentication:** JWT and BCrypt
- **Testing:** JUnit 5, Mockito, Testcontainers
- **Tools:** Git, GitHub, Docker, Docker Compose, Postman, Swagger UI

## Architecture

The planned architecture is a layered monolith:

- React SPA frontend
- Spring Boot REST API
- PostgreSQL database

The frontend will call the REST API for authentication, business logic, and
persistence. The database schema is designed to cover the current UI flows,
including:

- `users`, `provider_profiles`, `provider_documents`
- `categories`, `services`
- `availability_rules`, `availability_slots`
- `bookings`, `booking_status_history`
- `reviews`, `notifications`, `complaints`

`availability_rules` store the provider's recurring weekly schedule, while
`availability_slots` store concrete dated slots that bookings reference.

## Booking Workflow

Booking statuses follow this lifecycle:

`REQUESTED` → `ACCEPTED` → `IN_PROGRESS` → `COMPLETED`

A booking may also become `REJECTED` or `CANCELLED`. Every status change is
intended to be recorded in `booking_status_history`, and only one booking may
hold a given slot in `ACCEPTED`, `IN_PROGRESS`, or `COMPLETED` state.

## Project Structure

```text
ServeEase/
├── frontend/
│   ├── public/                 # Static files (favicon)
│   ├── src/
│   │   ├── assets/             # Images and visual assets
│   │   ├── components/         # Shared, dashboard, and UI components
│   │   ├── context/            # Role contexts and providers
│   │   ├── data/               # Mock data
│   │   ├── pages/              # Public, customer, provider, and admin pages
│   │   ├── api.js              # Axios client (prepared for backend)
│   │   ├── App.jsx             # Route definitions
│   │   └── main.jsx            # Application entry point
│   ├── index.html
│   └── package.json
├── LICENSE
└── README.md
```

## Getting Started

Run the frontend from the `frontend/` directory:

```bash
cd frontend
npm install
npm run dev
```

The development server is available at `http://localhost:5173/`.

Other commands:

```bash
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run Oxlint
```

### Demo Access

The login page offers preview authentication and quick demo buttons for each
role. You can also open the dashboards directly:

- `/customer`
- `/provider`
- `/admin`

## Data and Persistence Status

- All application data currently comes from `frontend/src/data/mockData.js`
  and React Context state.
- There is no real authentication yet: passwords are not verified and no JWT
  or session is issued.
- Data is not persisted; reloading the page resets the application state.
- Role dashboards mostly use isolated mock datasets. A provider application
  submitted during registration appears in the admin approvals list in the
  current session, but customer/provider actions are not synchronized across
  separate roles yet.
- Uploaded images are stored as data URLs in memory (maximum 2 MB per image)
  and are lost on reload.
- `frontend/src/api.js` contains the configured Axios client, but it is not
  used until the backend exists.

## Roadmap

- Implement the Spring Boot REST API and PostgreSQL schema.
- Add JWT authentication, BCrypt password hashing, and role-based access.
- Replace mock data and context state with API calls.
- Connect provider availability rules and real bookable slots to bookings.
- Store uploaded photos and verification documents in file/object storage.
- Synchronize booking, complaint, review, and notification state across roles.
- Add backend integration tests and deployment configuration.
