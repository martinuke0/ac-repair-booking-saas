# AC Repair Booking SaaS

Simple, clean, enterprise-ready booking and lead system for AC/HVAC repair services.

## Why this market?

**Geographical market:** New Brunswick, NJ (and similar high-demand low-supply areas like Phoenix AZ, Fort Lauderdale FL, Troy MI).

From Town Demand Dec 2026 data:
- AC repair in New Brunswick, NJ: Score 82 (highest in US), 1,300 searches/mo, $73.62 CPC.
- Arizona ranks high for HVAC opportunity due to extreme heat (4,608 cooling degree days in Phoenix).
- Nationwide skilled trades shortage: 1.9M workers short. HVAC techs in high demand.

Demand far exceeds supply. Contractors are booked solid. Homeowners wait days or pay premiums.

## Business model (how to profit)

1. **Operate it yourself**: Use this as your local AC repair booking site. Generate leads, dispatch techs (hire or partner), charge $150-400 per service call. Margins high on emergency work.
2. **White-label SaaS**: Sell the system to local HVAC companies in underserved towns for $99-299/mo. They get online booking, you get recurring revenue.
3. **Lead gen**: Capture leads and sell exclusive leads to local pros at $30-80 each (based on high CPC).

## Action plan to start (practical, KISS)

### Week 1: Validate & Setup
- Deploy this repo to Vercel (free tier).
- Customize branding, service area (start with one city: New Brunswick NJ or Phoenix AZ).
- Set up Google Business Profile + basic ads targeting "AC repair near me" (CPC is high but conversion is strong).
- Get licensed if operating as contractor (or partner with one).

### Week 2-3: Get first customers
- Post in local Facebook groups, Nextdoor.
- Offer first 5 jobs at discount or same-day guarantee.
- Track leads in the simple admin (or add Airtable/Google Sheets).

### Month 2: Scale
- Hire 1-2 techs or sub out.
- Add maintenance plan upsells ($99-199/yr).
- Expand to neighboring towns.

### Tools needed
- Vercel for hosting (one-click from GitHub).
- Optional: Resend or Formspree for email notifications.
- Stripe for payments later.

## Tech (clean architecture)
- Next.js 14 App Router
- Simple client form → API route
- No overkill DB initially (use localStorage or add Supabase later)
- TypeScript, Tailwind-ready
- Easy to extend

## Deploy
1. Fork or clone.
2. `npm install`
3. `npm run dev`
4. Push to GitHub → Import on Vercel.

## Next steps
- Add calendar availability
- Admin dashboard for jobs
- SMS notifications
- Multi-location support

This solves a real problem: people can't get AC fixed when it's 100°F outside, and techs are overloaded. Be the reliable option.
