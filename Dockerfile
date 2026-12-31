# Two images from one file: "api", the server, and "web", the client behind nginx.

FROM node:22-slim AS client
WORKDIR /client
COPY client/package*.json ./
RUN npm ci
COPY client ./
RUN npm run build

FROM node:22-slim AS api
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY api/package*.json ./
RUN npm ci
COPY api ./
RUN npx prisma generate && install -d -o node -g node /data
COPY --chmod=755 docker/start-api.sh /usr/local/bin/start-api.sh
ENV NODE_ENV=production HOST=0.0.0.0 DATABASE_URL=file:/data/database.db
USER node
CMD ["start-api.sh"]

FROM nginx:1.29-alpine AS web
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=client /client/build /usr/share/nginx/html
