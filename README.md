# NEXORA

NEXORA is a polished, responsive multi-service digital ecosystem prototype built directly from `task.md`.

## Features

- Login and registration with browser-persisted demo sessions
- Personalized dashboard and wallet overview
- Global Video Hub presentation
- Medical pre-checkup with emergency and diagnosis-disclaimer messaging
- Local discovery view
- Earnings activities and referral interface
- Loan repayment calculator and eligibility modal
- Multi-currency wallet and transaction history
- CSV transaction export
- Search, notifications, profile, 2FA setup flow and support
- Role-aware administrator console
- Desktop sidebar, mobile bottom navigation and dark theme

## Run locally

Open `index.html` directly or serve the folder:

```powershell
python -m http.server 4173
```

Visit `http://localhost:4173`.

## Demo limitations

This version intentionally does not claim real API connectivity. Authentication, balances, transactions and lending data are demonstration records stored locally in the browser. Production use requires Supabase/Auth0, PostgreSQL, authorized video and map APIs, PCI-compliant payment providers and regulated lender integrations.

## Master prompt implementation status

The prototype now includes subscription planning, a restricted private creator revenue dashboard, business owner tools, and a demo AI assistant. It remains an explicit browser-prototype: real authentication, regulated financial transactions, API playback, lender decisions, and production medical services require external providers and server-side authorization.

See `FUNCTIONALITY_CHECKLIST.md` for feature status and `DEPLOYMENT_GUIDE.md` for GitHub and Vercel setup.
