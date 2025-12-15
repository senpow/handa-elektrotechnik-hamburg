# Handa Elektrotechnik - Next.js Website

Professionelle Website für eine Elektrofirma in Hamburg mit vollständigen SEO-optimierten Service-Seiten.

## 🚀 Projekt-Übersicht

- **797** Service-Seiten (Kombination aus 12 Dienstleistungen und 124 Standorte)
- **12** Service-Kategorien
- **124** Standorte in und um Hamburg
- **100%** SEO-optimiert mit einzigartigen Meta-Tags
- **Responsives** Design für alle Geräte
- **Datenbank** für Kontaktanfragen und Notrufe

## 📁 Projektstruktur

```
handa-elektrotechnik/
├── app/                    # Next.js App Router
│   ├── [slug]/            # Dynamische Service-Seiten
│   ├── globals.css        # Globale Styles
│   ├── layout.tsx         # Root Layout
│   ├── page.tsx          # Homepage
│   └── sitemap.ts        # Sitemap für SEO
├── api/                   # API-Routen
│   ├── contact/          # Kontaktformular
│   └── emergency/        # Notdienstanfragen
├── components/            # React-Komponenten
│   ├── Header.tsx        # Navigation & Header
│   └── Footer.tsx        # Footer
├── lib/                   # Hilfsfunktionen
│   ├── data.ts          # Datenladen
│   ├── types.ts         # TypeScript-Types
│   ├── seo.ts           # SEO-Hilfsfunktionen
│   └── prisma.ts        # Prisma-Client
├── public/               # Statische Dateien
├── prisma/              # Datenbank-Schema
└── pages/               # JSON-Service-Seiten (797 Dateien)
```

## 🛠️ Installation

1. **Node.js** (Version 18 oder höher) installieren

2. **Abhängigkeiten installieren:**
```bash
npm install
```

3. **Datenbank einrichten:**
   - PostgreSQL-Datenbank erstellen
   - `.env` Datei erstellen basierend auf `.env.example`
   - `DATABASE_URL` konfigurieren

4. **Prisma-Datenbank-Migration:**
```bash
npx prisma db push
```

5. **Entwicklungsserver starten:**
```bash
npm run dev
```

Die Website läuft unter `http://localhost:3000`

## 🌍 Deployment

### Vercel (empfohlen)

1. **GitHub-Repository erstellen:**
```bash
git init
git add -A
git commit -m "Initial commit"
git remote add origin https://github.com/username/handa-elektrotechnik.git
git push -u origin main
```

2. **Vercel-Konfiguration:**
   - Auf [vercel.com](https://vercel.com) anmelden
   - GitHub-Repository importieren
   - Environment Variables in Vercel hinzufügen

3. **Environment Variables in Vercel:**
   ```
   DATABASE_URL=Ihre-PostgreSQL-Datenbank-URL
   NEXT_PUBLIC_PHONE=+49 40 12345678
   NEXT_PUBLIC_EMERGENCY_PHONE=+49 40 98765432
   NEXT_PUBLIC_EMAIL=info@handa-elektrotechnik.de
   ```

4. **Automatisches Deployment:**
   - Jeder Push zum GitHub-Repository deployt automatisch
   - Previews für Pull-Requests verfügbar

### DigitalOcean App Platform

1. **Dockerfile erstellen:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. **Deploy mit App Platform:**
   - GitHub-Repository verbinden
   - Build Command: `npm install && npm run build`
   - Run Command: `npm start`
   - Environment Variables hinzufügen

### Andere Plattformen

- **Netlify:** Einfach für statische Sites (ohne Datenbank)
- **Heroku:** Mit PostgreSQL-Addon
- **AWS Amplify:** Mit RDS-Datenbank

## 📊 SEO-Funktionen

### Automatische Sitemap-Generierung
- Alle 797 Service-Seiten
- Kategorie-Seiten
- Standort-Seiten
- Dynamische Updates

### Meta-Tags für jede Seite
- Einzigartige Title-Tags
- Beschreibungen mit lokalen Keywords
- Open Graph Tags
- JSON-LD Structured Data

### Lokale SEO
- `Elektriker Hamburg` + Stadtteil-Kombinationen
- Dienstleistung + Standort Seiten
- Geo-spezifische Keywords

## 🎨 Design-Features

- **Farbschema:** Primär-Blau (#0066cc), Sekundär-Gelb (#ffcc00)
- **Typography:** Inter Font-Family
- **Responsive:** Mobile-first Ansatz
- **Animations:** Subtile Hover-Effekte
- **Icons:** Unicode-Symbole (schnell & einfach)

## 📱 Kontakt-Formulare

1. **Standard-Kontaktformular**
   - Speichert in `ContactForm` Tabelle
   - Benachrichtigung per E-Mail

2. **Notdienst-Formular**
   - Speichert in `EmergencyRequest` Tabelle
   - Sofortige Benachrichtigung
   - Risiko-Level Bewertung

3. **Anfrage für Angebot**
   - Speichert in `QuoteRequest` Tabelle
   - Detaillierte Projektinformationen

## 🗄️ Datenbank-Schema

Wichtige Tabellen:
- `ContactForm` - Kontaktanfragen
- `EmergencyRequest` - Notdienstanfragen
- `QuoteRequest` - Angebotsanfragen
- `CallbackRequest` - Rückrufwünsche
- `ServiceArea` - Servicegebiete
- `Testimonial` - Kundenbewertungen

## 🚀 Performance-Optimierung

- **Next.js 15** mit App Router
- **Static Site Generation** für alle Service-Seiten
- **Image Optimization** mit Next.js Image
- **Tailwind CSS** für minimales CSS
- **Code Splitting** automatisch

## 📈 Analytics

### Google Analytics 4
1. `NEXT_PUBLIC_GA_ID` in `.env` hinzufügen
2. GoogleAnalytics-Component einbinden

### Eigene Tracking
- PageViews werden in Datenbank gespeichert
- Formular-Submissions getrackt
- Konversionsraten berechnet

## 🔧 Wartung

### Content aktualisieren
- JSON-Dateien in `/pages` Verzeichnis bearbeiten
- Business-Profil in `../business-profile.json` anpassen
- Locations in `../locations.json` aktualisieren

### Neue Services hinzufügen
1. Service in `service-schema-template.json` hinzufügen
2. Neue JSON-Dateien für Kombinationen erstellen
3. Sitemap wird automatisch aktualisiert

## 🐛 Fehlerbehebung

### Build-Probleme
```bash
# Cache leeren
rm -rf .next

# Neu installieren
rm -rf node_modules package-lock.json
npm install
```

### Datenbank-Probleme
```bash
# Schema reset
npx prisma db push --force-reset

# Schema prüfen
npx prisma studio
```

## 📄 Lizenz

© 2024 Handa Elektrotechnik. Alle Rechte vorbehalten.

## 🤝 Unterstützung

Für Fragen oder Support:
- E-Mail: info@handa-elektrotechnik.de
- Telefon: +49 40 12345678
- Notdienst: +49 40 98765432