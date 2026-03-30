/**
 * Vercel serverless entrypoint for the Express app.
 * Export the Express `app` without starting a listener (Vercel calls per-request).
 */
module.exports = require('../src/server');

