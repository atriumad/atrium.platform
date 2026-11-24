#!/bin/sh
# Saves the password of the mailbox the website sends notifications from (SMTP_USER in .env),
# then restarts the website so it takes effect. Run it on the VPS; the password is never shown.
set -eu
cd "$(dirname "$0")"
USER_LINE=$(grep '^SMTP_USER=' .env | cut -d= -f2-)
if [ -t 0 ]; then
  printf 'Password for %s: ' "$USER_LINE"
  stty -echo; read -r P; stty echo; echo
else
  read -r P   # sent from the Mac password window (scripts/set-mail-password.sh)
fi
[ -n "$P" ] || { echo "Nothing entered, nothing changed."; exit 1; }
case "$P" in *"'"*) echo "Passwords with a ' character can't be stored this way."; exit 1;; esac
sed -i '/^SMTP_PASS=/d' .env
printf "SMTP_PASS='%s'\n" "$P" >> .env
docker compose up -d web >/dev/null 2>&1
echo "Saved. The website restarted with the new mail password."
