# ServeEase

ServeEase is a web platform for finding and booking local
services, such as plumbing, electrical work, cleaning, and appliance
repair.

> **Project status:** Planning stage. Development has not started yet.
> The features and technologies below describe the current plan, not an
> implemented application.

## Planned Features

-   **Customers:** Browse services and providers, check availability,
    request bookings, track booking status, and leave reviews.
-   **Service providers:** Manage profiles, services, prices, and
    available time slots; accept or reject booking requests.
-   **Administrators:** Approve providers, manage users and categories,
    monitor bookings, and handle complaints.

## Planned Technology Stack

-   **Frontend:** React, Tailwind CSS, Vite
-   **Backend:** Java 21, Spring Boot, Spring Security
-   **Database:** PostgreSQL 16
-   **Persistence and migrations:** Spring Data JPA, Hibernate, Flyway
-   **Authentication:** JWT and BCrypt
-   **Testing:** JUnit 5, Mockito, Testcontainers
-   **Tools:** Git, GitHub, Docker, Docker Compose, Postman, Swagger UI

## Planned Architecture

The project is intended to use a layered monolithic architecture:

-   React frontend
-   Spring Boot REST API
-   PostgreSQL database

The frontend will communicate with the backend through the REST API. The
backend will handle authentication, permissions, and application logic.

## Booking Workflow

The planned booking statuses are:

`REQUESTED` → `ACCEPTED` → `IN_PROGRESS` → `COMPLETED`

A booking may also become `REJECTED` or `CANCELLED`.

The system is intended to prevent more than one booking from being
accepted for the same time slot.

## Current Status

No application features have been implemented yet. Setup instructions,
API details, and run commands will be added when the corresponding parts
of the project are created.