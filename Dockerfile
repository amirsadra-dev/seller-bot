# ---------------------------------------------------------------------------
# Seller Bot website — static-first Next.js image.
# There is no database, no migration step and no admin service.
# ---------------------------------------------------------------------------

FROM node:24-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# --- dependencies ----------------------------------------------------------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# --- build -----------------------------------------------------------------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Public pages are prerendered, so every value used while rendering is baked in
# at build time: the canonical origin, the CTA destination and the search-engine
# verification tokens. Pass them as build args (see docker-compose.yml).
ARG SITE_URL="http://localhost:3000"
ARG BALE_BOT_URL=""
ARG GOOGLE_SITE_VERIFICATION=""
ARG BING_SITE_VERIFICATION=""
ENV SITE_URL=${SITE_URL} \
    BALE_BOT_URL=${BALE_BOT_URL} \
    GOOGLE_SITE_VERIFICATION=${GOOGLE_SITE_VERIFICATION} \
    BING_SITE_VERIFICATION=${BING_SITE_VERIFICATION}

# Standalone output is only produced for the image; `next start` cannot serve it.
ENV NEXT_OUTPUT_STANDALONE=1

RUN npm run build

# --- runtime ---------------------------------------------------------------
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -g 1001 -S nodejs \
  && adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Article bodies are read from disk when a page is rendered; the pages are
# prerendered, but shipping the files keeps any future dynamic render working.
COPY --from=builder --chown=nextjs:nodejs /app/src/content/blog ./src/content/blog

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "server.js"]
