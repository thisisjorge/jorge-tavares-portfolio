export const LAB_SERVICE_TIMEOUT_MS = 60_000

// Allow the server's full execution window plus time for the response to arrive.
export const LAB_CLIENT_TIMEOUT_MS = LAB_SERVICE_TIMEOUT_MS + 5_000
