# Stellar Grassroots

Community funding platform for grassroots events and initiatives.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## Features

- Sign up / Sign in (with mock auth using localStorage)
- Builder dashboard to submit funding applications
- Admin dashboard to review and approve applications
- Application form with mock data storage
- Beautiful design system (yellow/black brand)
- Mobile responsive

## Testing

### Test Signup
1. Go to `/auth/signup`
2. Fill in form
3. Select role (Builder or Admin)
4. Click Sign Up

### Test Signin
1. Go to `/auth/signin`
2. Use credentials from signup
3. Access appropriate dashboard

### Test Application
1. As Builder, click "New Application"
2. Fill out event details
3. Submit
4. View in dashboard

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Mock data in localStorage (no backend yet)
- Responsive design

## Deployment

Automatically deploys to Vercel on push to main branch.

## Next Steps

- Integrate with Supabase backend
- Add real authentication
- Add payment processing
- Add post-event reporting
- Add admin review/scoring interface
