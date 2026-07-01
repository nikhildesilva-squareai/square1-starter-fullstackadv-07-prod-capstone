/**
 * Stripe Helpers
 * Checkout session creation and webhook event handling.
 */

function createCheckoutSession(priceId, userId) {
  throw new Error('TODO: implement createCheckoutSession — validate priceId and userId, call Stripe API, return session');
}

function handleWebhook(payload, sig) {
  throw new Error('TODO: implement handleWebhook — verify signature with STRIPE_WEBHOOK_SECRET, parse and return event');
}

module.exports = { createCheckoutSession, handleWebhook };
