# Operations Runbook

## Overview

Brief description of the platform, its architecture, and key components.

## Deployment

- **Staging:** steps to deploy to staging environment
- **Production:** steps to deploy to production via Vercel
- **Environment variables:** list of required secrets and where they are stored

## Monitoring

- **Sentry:** error tracking dashboard link and alert channels
- **Health endpoint:** `GET /api/health` — expected response shape
- **Key metrics:** latency p95, error rate, active subscriptions

## Incidents

- **Severity levels:** S1 (full outage) through S4 (cosmetic)
- **On-call rotation:** who to page and escalation path
- **Communication:** status page and stakeholder notification process

## Rollback

- **Vercel rollback:** instant rollback to previous deployment via dashboard
- **Database rollback:** migration revert steps
- **Feature flags:** disabling features without redeployment
