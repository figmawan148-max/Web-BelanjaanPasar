# Belanjaan Pasar — Bold App-First Redesign

## Product positioning
The website is a promotional and trust-building landing page. The primary conversion is the Belanjaan Pasar app, not a web checkout or WhatsApp order.

- Desktop: show a QR code only after the official Google Play listing URL is configured.
- Mobile: the primary CTA opens the official Google Play listing only after it is configured.
- Pre-launch: show an honest “Segera hadir di Google Play” state. Do not route to /app-demo or use a placeholder link.
- WhatsApp: customer support only, with explicit “Customer Service” labeling.

## Creative direction
Bold, expressive, fresh-market digital brand. Preserve the existing forest-green identity, then add stronger typography, editorial photography, asymmetric layouts, clear dark/light section rhythm, and restrained warm-orange accents.

## Information architecture
1. Navbar
2. Hero / value proposition
3. Trust and benefits strip (replaces unverified visitor counters)
4. Category marquee / product discovery
5. Product showcase
6. Features
7. Services
8. Promo (only verified offers; no fabricated countdown)
9. How it works in the app
10. Dedicated app download section
11. About / brand story
12. FAQ
13. Contact and location (WhatsApp explicitly customer support)
14. Footer

## Implementation phases
### P0 — Conversion integrity
- Centralize the Google Play URL in app/utils/app-links.ts.
- Keep the URL empty until the official listing exists.
- Use a consistent pre-launch state in every CTA location.
- Generate desktop QR codes from the official listing URL only.
- Remove web-demo and WhatsApp order destinations from primary conversion paths.

### P1 — Landing page redesign
- Redesign Navbar and Hero around one primary app CTA and one secondary discovery CTA.
- Replace static visitor statistics with factual benefits.
- Make Product Showcase editorial and clearly promotional, not web checkout.
- Differentiate Features, Services, Promo, and How It Works.
- Add dedicated app-download bridge after How It Works.
- Preserve About, FAQ, Contact, and Footer content while correcting hierarchy and CTA labels.

### P2 — Motion, responsive, accessibility
- Use subtle scroll reveals, restrained hover feedback, and limited hero motion.
- Respect prefers-reduced-motion.
- Disconnect IntersectionObservers when directive elements unmount.
- Ensure keyboard focus, touch targets, image dimensions, and mobile horizontal-scroll behavior.

### P3 — QA before merge
- Verify all images and public asset paths (including case-sensitive paths).
- Search for remaining href="#", /app-demo, and order-oriented WhatsApp links.
- Check promo prices, eligibility, delivery radius, hours, founding dates, and claims with the business owner.
- Run install, lint/typecheck if configured, npm run build, and responsive browser QA.
- Test desktop QR only when the official Play Store URL is configured.

## Known source-of-truth issues to resolve
- AppDownloadBlock.vue previously used /app-demo for QR and Play Store links.
- TheNavbar.vue primary CTA previously used href="#".
- TheHero.vue copy previously promoted WhatsApp ordering.
- TheVisitorActivity.vue displayed static visitor counts.
- ThePromo.vue used a placeholder voucher URL and a midnight-reset countdown when no end date was configured.
- TheAbout.vue generated a QR code to /app-demo and contains time-sensitive company facts that must be verified.
- TheFooter.vue had inconsistent operating hours versus the Contact section.

## Release gate
Do not publish any download CTA as a working Google Play link until the official listing URL has been supplied and verified. Pre-launch UI must communicate “Segera hadir” without pretending the app is already downloadable.
