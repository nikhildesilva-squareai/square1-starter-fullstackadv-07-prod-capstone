/**
 * Monitoring & Observability
 * Sentry integration and health-check endpoint logic.
 */

function initSentry() {
  throw new Error('TODO: implement initSentry — configure @sentry/nextjs with DSN from env');
}

function captureError(error) {
  throw new Error('TODO: implement captureError — send error to Sentry with context');
}

function healthCheck() {
  throw new Error('TODO: implement healthCheck — return { status, uptime, timestamp, services: { db, stripe } }');
}

module.exports = { initSentry, captureError, healthCheck };
