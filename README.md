# Shared Hydro Add-on Utilities

Small runtime-neutral helpers shared by sibling add-ons. This directory is a library, not a Hydro add-on entrypoint.

- `mongo.js` centralizes ObjectId conversion used by Ticket and BigUser. Callers pass Hydro's own `ObjectId` constructor to keep BSON values compatible with the active driver.
- `safe-json.js` centralizes inline-script JSON escaping. Options preserve each caller's existing null and HTML-escaping behavior.

Run the isolated checks with `node test.js`.
