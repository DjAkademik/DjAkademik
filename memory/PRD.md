# ANDRE SPA Website - PRD

## Original Problem Statement
Build a modern massage parlor website for ANDRE SPA (andrespa.lv) with 6 service categories, multilingual support (LV, RU, EN, DE), pinned contact info, and informative sections.

## Architecture
- **Frontend**: React SPA with Tailwind CSS, Cormorant Garamond + Outfit fonts
- **Backend**: FastAPI (minimal - static content website)
- **Database**: MongoDB (available for future CMS features)
- **Translations**: Client-side i18n via React Context

## User Personas
- Existing clients looking for service info/prices
- New clients discovering the salon
- International visitors (RU, EN, DE speakers)

## Core Requirements
- 6 service categories with real content from andrespa.lv
- 4-language support (LV main, RU, EN, DE)
- Pinned contact bar (phone + email)
- Navigation: Par mani, Kontakti, Apmaksa, Konsultācija, Sadarbība
- Color scheme: black/white/golden/orange/light green
- Social links: Facebook, Instagram, Telegram

## What's Been Implemented (Dec 2025)
- Full single-page website with all 6 service categories
- All content from andrespa.lv copied verbatim (Latvian)
- Translations for RU, EN, DE
- Hero section with ANDRE SPA branding
- About, Contacts, Payment, Consultation, Cooperation sections
- Language switcher (4 languages)
- Responsive design
- ZIP archive available for download
- 100% frontend tests passing

## Prioritized Backlog
- P0: None (core complete)
- P1: SEO meta tags per language, Google Maps embed in Contacts
- P1: Admin panel for editing services/prices (CMS)
- P2: Online booking integration
- P2: WhatsApp chat widget
- P3: Client testimonials section
- P3: Photo gallery of the studio

## Next Tasks
1. Add Google Maps iframe to contacts section
2. Implement admin panel for content management
3. Add online booking functionality
