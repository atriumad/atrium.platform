#!/bin/sh
# Daily status check (was a Vercel cron at 08:00 UTC): calls /api/cron/check inside the app with its CRON_SECRET.
cd /opt/atriumstatus/deploy && docker compose exec -T statusapp node -e "fetch(\"http://localhost:3030/api/cron/check\",{headers:{authorization:\"Bearer \"+process.env.CRON_SECRET}}).then(r=>r.text()).then(t=>console.log(new Date().toISOString(),t.slice(0,300)))"
