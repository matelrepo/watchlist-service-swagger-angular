# Watchlist Web (Angular Client)

A lightweight Angular standalone frontend for managing a trading symbol watchlist, built to consume the Spring Boot `watchlist-service` REST API and surface RFC 9457 / Spring `ProblemDetail` validation and conflict errors cleanly in the UI.
This serves a study case to demonstrate Angular/Swagger

## What This Slice Covers

* **Watchlist UI (`WatchlistComponent`):**
  * Displays tracked trading symbols (`symbol`, `targetPrice`, `note`) fetched on load via `GET /api/watchlist`.
  * Provides a reactive form (`ReactiveFormsModule`) to add new symbols via `POST /api/watchlist`.
  * Supports deleting tracked symbols via `DELETE /api/watchlist/{id}`.
* **Typed API Service (`WatchlistService`):**
  * Wraps `HttpClient` calls against `http://localhost:8080/api/watchlist`.
  * Uses strict TypeScript interfaces (`WatchlistItem`, `AddWatchlistItemRequest`) aligned with the backend DTOs.
* **Structured Backend Error Handling (`formatApiError`):**
  * Parses Spring Boot `ProblemDetail` payloads (`detail`, `title`, and the `errors` field-validation map) from `HttpErrorResponse` into readable UI alerts.
  * Handles network/server-unreachable states (`status === 0`) gracefully.

## Prerequisites

* **Node.js** (v22+ / v26) & **npm**
* **Angular CLI** (`22.x`)
* **Backend API running locally:** Start the Spring Boot `watchlist-service` on `http://localhost:8080` (with CORS enabled for `http://localhost:4200`) before using the UI.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
