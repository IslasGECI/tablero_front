# DOCS.md — tablero_front

## /

Root portal page listing all available front-ends.

- **Parameters**: None
- **Returns**: HTML page with a list of links to each front-end.

---

## /reproducibilidad/

Reproducibility dashboard page.

- **Parameters**: None
- **Returns**: HTML page with a table displaying reproducibility status.
- **Notes**:
  - Page auto-refreshes every 600 seconds.
  - Requires JavaScript (jQuery) to populate the table.
  - Table columns: Repositorio, Objetivo, Reproducible.

---

## /checa-datos/

Checa datos page for verifying trap positions against MapSource records.

- **Parameters**: None
- **Returns**: HTML page with a form to upload two files.
- **Notes**:
  - Requires JavaScript (`/js/main.js`) to submit the form and display results.
  - Posts to `http://islasgeci.org:300/check_traps_ids` (janitor API).
  - Form fields: positions file (`.xlsx`) and MapSource file (`.tsv`).

---

## /hola/

Greeting page.

- **Parameters**: None
- **Returns**: HTML page with `¡Hola <nombre>!` when `/auth/me` returns an
  email, or `Por favor inicia tu sesión.` otherwise.
- **Notes**:
  - Reads `GET /auth/me`; the endpoint is absent until the auth service exists.
  - Derives the name from the local part of the email, splitting on dots.
  - Reached directly; the root portal does not link to it.

---

## /js/json2table.js

JavaScript module that populates the reproducibility table.

- **Parameters**: None
- **Returns**: JavaScript file.
- **Notes**:
  - Fetches data from `http://islasgeci.org:500/api/v1/dashboard` (external API).
  - Executes on `window.load` event.
  - Expects a JSON array of objects with fields: `repo`, `objetivo`, `develop`.
  - The `develop` field is used as an image source URL for the Reproducible column.
