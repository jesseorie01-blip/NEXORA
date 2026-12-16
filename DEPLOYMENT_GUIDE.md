# NEXORA Deployment Guide

## Local preview

```powershell
cd "c:\Users\HP\Desktop\.JESSE project\.project #2"
python -m http.server 4173
```

Open `http://localhost:4173`.

## GitHub

Create a GitHub repository, then configure the remote:

```powershell
git add .
git commit -m "Build NEXORA prototype"
git branch -M main
git remote add origin https://github.com/YOUR_ACCOUNT/YOUR_REPOSITORY.git
git push -u origin main
```

Do not commit secrets or environment files.

## Vercel

1. Import the GitHub repository in Vercel.
2. Set the framework preset to Other for this static build.
3. Keep `index.html` as the entry point.
4. Add production environment variables only after adding server-side integrations.
5. Verify the HTTPS URL and test authentication, wallet, and navigation flows.

## Required before production financial or medical use

- Supabase or equivalent authentication and PostgreSQL database
- Server-side role verification
- Authorized payment provider and signed webhooks
- Licensed lending partner integration
- Authorized maps/video APIs
- Healthcare privacy and scheduling controls
- Audit logging, backup, encryption and incident procedures
