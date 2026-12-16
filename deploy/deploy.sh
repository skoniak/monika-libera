#!/bin/bash
# Wdrożenie na serwerze — uruchamia konto deploy.
# Każdy błąd przerywa skrypt, więc restart następuje tylko po udanym buildzie.
set -euo pipefail

cd /home/deploy/apps/monika-libera

# npm potrafi zmienić lockfile na serwerze, co blokowałoby pobranie kodu
git checkout -- package-lock.json
git pull --ff-only origin master
npm ci

BUILD=$(git rev-list --count HEAD)
echo "{\"build\":$BUILD,\"date\":\"$(date +%Y.%m.%d-%H:%M)\"}" > public/version.json
npm run build

# Jedyne polecenie, które deploy może wykonać przez sudo bez hasła
sudo /usr/bin/systemctl restart monika-libera

# Aplikacja wstaje kilka sekund — czekamy na odpowiedź maks. ok. 30 s
HTTP=000
for _ in $(seq 1 30); do
  HTTP=$(curl -s -o /dev/null -m 5 -w '%{http_code}' http://127.0.0.1:3100/ || true)
  [ "$HTTP" != "000" ] && break
  sleep 1
done
STATUS=$(systemctl is-active monika-libera || true)

echo "Build:  #$BUILD ($(git rev-parse --short HEAD))"
echo "Next:   $(node -p "require('next/package.json').version")"
echo "Usługa: $STATUS"
echo "HTTP:   $HTTP"

# 401 jest poprawne, gdy ustawiono SITE_PASSWORD
if [ "$STATUS" != "active" ] || { [ "$HTTP" != "200" ] && [ "$HTTP" != "401" ]; }; then
  echo "UWAGA: strona nie odpowiada prawidłowo — sprawdź: systemctl status monika-libera" >&2
  exit 1
fi
