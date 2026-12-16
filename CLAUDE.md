# Monika Libera — portfolio fotografki

## Stos
Next.js 15 (App Router, TypeScript, Tailwind CSS) + Sanity CMS, hostowane na własnym serwerze

## Referencja wizualna
latoyarubyfrazier.com/artworks/ — biały czysty layout, grid kolekcji z tytułami, minimalna nawigacja.

## Różnice vs referencja
- Hover na kolekcji: mleczny biały overlay (opacity ~70%) + tekst opisu wjeżdżający z dołu z opóźnieniem (staggered fade-in, linia po linii)
- Przełącznik trybu pozytyw/negatyw: CSS variables --bg i --text się odwracają, zdjęcia BEZ ZMIAN
- Przełącznik PL/EN
- Panel admina: /studio (Sanity Studio embedded)

## Struktura stron
- / — nazwa + nawigacja + grid kolekcji (główna strona = artworks)
- /bio — rich text z Sanity
- /achievements — rich text z Sanity
- /contact — dane kontaktowe
- /[slug] — galeria kolekcji (PÓŹNIEJ)
- /studio — Sanity Studio

## Kolorystyka
- Tryb pozytyw: tło #FFFFFF, tekst #000000
- Tryb negatyw: tło #000000, tekst #FFFFFF
- Bez dodatkowych kolorów akcentowych — czysty b&w

## Typografia
- Nagłówki: serif (np. Playfair Display lub Cormorant Garamond)
- Body: sans-serif (np. Inter lub system font)
- Nazwa "Monika Libera": duża, serif, uppercase, letter-spacing

## Ważne
- Zdjęcia NIGDY nie odwracają kolorów przy przełączniku trybu
- Grid kolekcji: responsywny, 2 kolumny na mobile, 3 na desktop
- Sanity projectId i dataset podawane przez env variables
- SITE_PASSWORD w env — jeśli ustawiony, middleware wymusza basic auth na wszystkich stronach POZA /studio
- Analytics: Cloudflare Web Analytics (włączane w dashboardzie Cloudflare, zero kodu, zero cookies)

## Wdrażanie
- Własny serwer: `next start` na porcie 3100 (`npm run start:prod`), bez static export i edge
- systemd: usługa `monika-libera` (użytkownik `www-data`), wzór w `deploy/monika-libera.service`; env z `.env.production` na serwerze
- Caddy: reverse proxy monikalibera.com → localhost:3100, wzór w `deploy/Caddyfile.example`
- Kod na serwerze: `/home/deploy/apps/monika-libera`; wdrożenie to `deploy/deploy.sh` uruchamiany z konta `deploy` (pobiera master, buduje, restartuje usługę)
- Konto `deploy` może bez hasła wykonać przez sudo wyłącznie `sudo /usr/bin/systemctl restart monika-libera`
- Wdraża wyłącznie Marcin
