# Lead Form Delivery Setup

The contact and free-audit forms submit to the Vercel Function at `/api/lead`. The function validates submissions, applies a best-effort per-instance rate limit and sends accepted requests to `jaheddetails@gmail.com` through Resend.

## Required Vercel Environment Variables

- `RESEND_API_KEY`: server-only Resend API key. Do not add this to Vite-prefixed variables or frontend code.
- `RESEND_FROM_EMAIL`: sender address on a domain verified in Resend, for example `Website enquiries <forms@example.com>`.

Add both variables to the Vercel project for Production, then redeploy. Configure Preview separately if preview forms should send mail. The endpoint returns `503` until both values are present, and the website does not show a success state in that case.

Submissions are delivered by email; this project does not currently store them in a database. The in-memory rate limit is best-effort and is not shared across serverless instances. A durable rate limit or database requires a provisioned storage service.