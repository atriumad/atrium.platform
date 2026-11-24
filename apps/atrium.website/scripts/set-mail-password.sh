#!/bin/sh
# Opens a Mac password window for the mailbox the website sends notifications from, and saves it
# on the VPS (deploy/vps/set-mail-password.sh). The password is never printed.
set -eu
P=$(osascript -e 'text returned of (display dialog "Password for the Atrium website mailbox (website notifications):" default answer "" with hidden answer buttons {"Cancel", "Save"} default button "Save" with title "Atrium website mail")') || { echo "Cancelled, nothing changed."; exit 1; }
printf '%s\n' "$P" | ssh -i ~/.ssh/atrium_vps_ops root@2.24.194.204 sh /opt/atriumsite/deploy/set-mail-password.sh
