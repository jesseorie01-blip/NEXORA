# NEXORA Production Deployment

## Required services
- Supabase project with PostgreSQL authentication
- Stripe account with signed webhooks
- Google Maps Places API
- YouTube Data API
- Optional OpenAI API
- Vercel account and custom domain

## Environment variables
Copy `.env.example` into Vercel project environment settings. Never commit real secrets.

## Database
Apply `supabase/migrations/001_production_core.sql` using the Supabase SQL editor or migration CLI.

## Stripe
1. Create Basic, Premium and VIP recurring prices.
2. Set `STRIPE_PRICE_*` values.
3. Add `/api/webhooks/stripe` as an endpoint.
4. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.

## Deploy
1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Set environment variables for Production and Preview.
4. Deploy and verify HTTPS.
5. Test registration, checkout, webhook reconciliation and subscription cancellation.

## External operations
Real money, medical data and lending applications must not be enabled until the owner has completed provider onboarding and legal/security review.
