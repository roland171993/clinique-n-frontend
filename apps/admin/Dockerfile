# ============================================================
# Dockerfile — App Admin Clinique N (Next.js 15)
# Multi-stage : builder + runner optimisé
# ============================================================

FROM node:20-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# ---- Étape 1 : Installation des dépendances ----
FROM base AS instalateur
COPY package.json package-lock.json ./
COPY apps/admin/package.json ./apps/admin/
COPY packages/ui/package.json ./packages/ui/
COPY packages/client-api/package.json ./packages/client-api/
COPY packages/types/package.json ./packages/types/
COPY packages/auth/package.json ./packages/auth/
COPY packages/i18n/package.json ./packages/i18n/
RUN npm ci --workspace=apps/admin --include-workspace-root

# ---- Étape 2 : Construction ----
FROM base AS constructeur
WORKDIR /app
COPY --from=instalateur /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build --workspace=apps/admin

# ---- Étape 3 : Runner de production ----
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=constructeur /app/apps/admin/public ./public
COPY --from=constructeur --chown=nextjs:nodejs /app/apps/admin/.next/standalone ./
COPY --from=constructeur --chown=nextjs:nodejs /app/apps/admin/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
