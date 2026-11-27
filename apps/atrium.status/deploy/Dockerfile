# Atrium status board on the Atrium VPS (moved from Vercel on 27 Nov 2026).
# Monorepo build: bun installs the workspace, the snapshot script runs, Next builds and serves the app.
FROM node:24-bookworm-slim AS build
COPY --from=oven/bun:1.3.2 /usr/local/bin/bun /usr/local/bin/bun
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /repo
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN bun install --frozen-lockfile || bun install
ARG NEXT_PUBLIC_WEBSITE_URL NEXT_PUBLIC_GRADER_URL NEXT_PUBLIC_STATUS_URL NEXT_PUBLIC_CLIENT_CHWF_URL NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
ENV NEXT_PUBLIC_WEBSITE_URL=$NEXT_PUBLIC_WEBSITE_URL NEXT_PUBLIC_GRADER_URL=$NEXT_PUBLIC_GRADER_URL NEXT_PUBLIC_STATUS_URL=$NEXT_PUBLIC_STATUS_URL NEXT_PUBLIC_CLIENT_CHWF_URL=$NEXT_PUBLIC_CLIENT_CHWF_URL NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=$NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
RUN cd apps/atrium.status && bun run build

FROM node:24-bookworm-slim
COPY --from=oven/bun:1.3.2 /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /repo
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0
COPY --from=build /repo ./
WORKDIR /repo/apps/atrium.status
EXPOSE 3030
CMD ["npx", "next", "start", "-p", "3030"]
