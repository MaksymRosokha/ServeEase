# ServeEase — Frontend

Frontend of **ServeEase**, a home-services booking platform for customers,
local service providers, and platform administrators.

Built with **React 19**, **Vite 8**, **Tailwind CSS 4**, and **React Router 7**.
The application is a fully interactive frontend prototype that currently runs
on in-memory mock data and React Context state.

## Features

### Public

- Landing page with service catalogue, search, and category filters.
- Featured providers, platform stats, booking workflow, FAQ, and contact form
  preview.
- Preview booking modal with slot, address, and notes selection.
- Preview login and registration (`/login`), including provider signup with
  identity document and trade certificate uploads.

### Customer (`/customer`)

- Overview, browse services, provider directory, bookings, booking details,
  history, and reviews.
- Create booking requests, cancel eligible bookings, and track status history.
- File complaints and add or delete reviews for completed bookings.
- Notifications and profile settings with profile photo upload.

### Provider (`/provider`)

- Overview with requests, upcoming visits, earnings preview, and rating.
- Manage services: create, edit, activate/deactivate, delete, and upload
  service photos.
- Handle requests: accept, decline, start work, complete work, and cancel
  accepted bookings.
- Weekly availability grid (`06:00`–`18:00`) with slot toggles and away mode.
- Reviews with replies, notifications, and profile settings with profile photo
  upload.

### Admin (`/admin`)

- Platform overview, customers, and providers.
- Provider approvals with uploaded identity document and trade certificate
  previews.
- Service categories with descriptions and category photos.
- Complaints management with status updates and admin notes.
- Notifications and profile settings with profile photo upload.

## Routes

| Path | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Landing page |
| `/login` | Public | Preview login and registration |
| `/customer` | Customer demo | Customer overview |
| `/customer/browse` | Customer demo | Browse services |
| `/customer/providers` | Customer demo | Provider directory |
| `/customer/bookings` | Customer demo | Booking list |
| `/customer/bookings/:id` | Customer demo | Booking details |
| `/customer/history` | Customer demo | Booking history |
| `/customer/reviews` | Customer demo | Customer reviews |
| `/customer/notifications` | Customer demo | Customer notifications |
| `/customer/profile` | Customer demo | Customer profile settings |
| `/provider` | Provider demo | Provider overview |
| `/provider/services` | Provider demo | Manage services |
| `/provider/requests` | Provider demo | Booking requests |
| `/provider/availability` | Provider demo | Weekly availability |
| `/provider/reviews` | Provider demo | Customer reviews and replies |
| `/provider/notifications` | Provider demo | Provider notifications |
| `/provider/profile` | Provider demo | Provider profile settings |
| `/admin` | Admin demo | Platform overview |
| `/admin/customers` | Admin demo | Customer management |
| `/admin/providers` | Admin demo | Provider management |
| `/admin/approvals` | Admin demo | Provider approval queue |
| `/admin/categories` | Admin demo | Service categories |
| `/admin/complaints` | Admin demo | Complaint management |
| `/admin/notifications` | Admin demo | Admin notifications |
| `/admin/profile` | Admin demo | Admin profile settings |

The login page also provides quick buttons to open each role's demo dashboard.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`)
- React Router 7
- Axios (client configured in `src/api.js`, not connected yet)
- Oxlint

## Project Structure

```text
frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                 # Images and visual assets
│   ├── components/
│   │   ├── dashboard/          # Dashboard layout, charts, stats, filters
│   │   ├── ui/                 # Shared UI primitives and upload field
│   │   ├── BookingModal.jsx
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx
│   │   └── Navbar.jsx
│   ├── context/
│   │   ├── CustomerContext.js  # Context object + useCustomer hook
│   │   ├── CustomerProvider.jsx
│   │   ├── ProviderContext.js
│   │   ├── ProviderProvider.jsx
│   │   ├── AdminContext.js
│   │   └── AdminProvider.jsx
│   ├── data/
│   │   └── mockData.js         # Mock users, services, bookings, etc.
│   ├── pages/
│   │   ├── customer/           # Customer dashboard pages
│   │   ├── provider/           # Provider dashboard pages
│   │   ├── admin/              # Admin dashboard pages
│   │   ├── Home.jsx
│   │   └── Login.jsx
│   ├── api.js                  # Configured Axios client
│   ├── App.jsx                 # Route definitions
│   ├── index.css               # Tailwind entry and theme styles
│   └── main.jsx                # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

Context hooks are kept in `.js` files and provider components in `.jsx` files
so React Fast Refresh works correctly.

## Getting Started

Requires a recent Node.js LTS release with npm.

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173/`.

### Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Create production build in dist/
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

### Environment Variables

`src/api.js` reads `VITE_API_URL` as the API base URL:

```env
VITE_API_URL=http://localhost:8080/api
```

This is optional for now because the backend is not connected and the client
is not yet used by the UI.

## State and Data

- Mock data lives in `src/data/mockData.js`.
- Each role has its own React Context provider mounted at the app root.
- There is no backend, database, real authentication, or persistence yet.
- State resets on page reload.
- Role dashboards mostly use separate mock datasets. A provider application
  submitted during registration is added to the admin approvals queue for the
  current session, but other customer/provider actions are not synchronized
  across roles.
- Uploaded images are stored as data URLs in context (maximum 2 MB per image)
  and are lost on reload.
- Booking modal slots currently come from `DEMO_SLOTS`; real provider slots
  and `slot_id` linkage are planned with the backend.


## Deployment Notes

`npm run build` outputs static files to `dist/`. Because the app uses
client-side routing, configure the hosting server to fall back to `index.html`
for unknown paths.
