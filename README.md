# Bij Olaf — Massagepraktijk

Officiële website voor **Bij Olaf**, een persoonlijke massagepraktijk door Olaf Duits.

## Technische stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS 3**
- **Framer Motion** — subtiele animaties
- **Lucide React** — iconen
- **Resend** — e-mail via contactformulier (optioneel)

## Lokaal opstarten

```bash
# 1. Installeer dependencies
npm install

# 2. Maak .env.local aan (zie .env.local.example)
cp .env.local.example .env.local

# 3. Start de development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## Pagina's

| Route | Pagina |
|---|---|
| `/` | Homepage met hero, introductie, massages, sfeer en CTA |
| `/massages` | Gedetailleerde uitleg van alle drie massages |
| `/over` | Verhaal van Olaf, filosofie en kernwaarden |
| `/contact` | Contactformulier en contactgegevens |
| `/afspraak` | Informatie over het maken van een afspraak |

## E-mail (Resend)

Het contactformulier werkt zonder configuratie (berichten worden gelogd in development). Voor productie:

1. Maak een account aan op [resend.com](https://resend.com)
2. Voeg `RESEND_API_KEY` toe aan `.env.local`
3. Stel optioneel `CONTACT_EMAIL` in (standaard: `contact@bijolaf.nl`)

```env
RESEND_API_KEY=re_xxxxxxxxxx
CONTACT_EMAIL=contact@bijolaf.nl
```

## Deployment (Vercel)

```bash
# Via Vercel CLI
vercel

# Of koppel de GitHub repository aan Vercel via het dashboard
# Voeg environment variables in via Vercel Dashboard → Settings → Environment Variables
```

## Aanpassen

### Contactgegevens
Zoek naar `contact@bijolaf.nl` in de codebase om e-mailadressen bij te werken.

### Kleuren
Het kleurenpalet staat in `tailwind.config.ts`:
- `blush` — zacht roze (#ffe0e0)
- `lemon` — zachte geel (#ffffe0)  
- `sand` — warme zand (#e0e0c0)
- `sage` — olijf/salie (#a0a080)
- `warm` — warme bruinen

### Logo en afbeeldingen
Afbeeldingen staan in `/public/images/`. Vervang `logo.png` om het logo te updaten.

### Boekingssysteem
De afspraakpagina (`/afspraak`) is voorbereid voor Calendly-integratie. Voeg een Calendly embed toe in `app/afspraak/page.tsx` wanneer dit beschikbaar is.

---

Gebouwd voor Bij Olaf — Rust · Aandacht · Balans
