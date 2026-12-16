# PushUp Credit

A premium, UI-first digital lending platform prototype.

## Stack
- React + TypeScript + Vite
- Framer Motion
- Recharts
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Netlify
This repository includes `netlify.toml` and `public/_redirects`.
Connect the repository to Netlify. Build command: `npm run build`; publish directory: `dist`.

## Prototype notice
The current experience uses demonstration data and client-side interactions only. No live lending, authentication, database or M-Pesa transactions are connected yet.

## Project owner and contact details
- Project owner / developer: Omary Washe Konde
- Business: PushUp Credit
- Phone / WhatsApp: +254 725 409 996
- Email: omarywashe001@gmail.com
- Supabase project: ibrxgolfavywvynzhvcq
- Supabase URL: https://ibrxgolfavywvynzhvcq.supabase.co

The Supabase publishable key is configured through the local environment template. Keep the Supabase secret key server-side in Netlify environment variables only; never commit it to this repository or expose it through a VITE_ variable. The secret key previously shared in chat should be rotated before use.
