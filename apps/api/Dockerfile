# Multi-stage build for the Ananta NestJS API.
FROM node:20-slim AS base
WORKDIR /app
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# --- Dependencies (workspace-aware) ---
FROM base AS deps
COPY package.json package-lock.json* ./
COPY packages ./packages
COPY apps/api/package.json ./apps/api/package.json
RUN npm install

# --- Build ---
FROM deps AS build
COPY . .
RUN npm run prisma:generate --workspace=@ananta/api \
  && npm run build --workspace=@ananta/types --workspace=@ananta/config \
  && npm run build --workspace=@ananta/api

# --- Runtime ---
FROM base AS runtime
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apps/api/dist ./dist
COPY --from=build /app/apps/api/package.json ./package.json
COPY --from=build /app/apps/api/prisma ./prisma
EXPOSE 3000
CMD ["node", "dist/main.js"]
