FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-bookworm-slim
ENV NODE_ENV=production PORT=3000 DATA_DIR=/data
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force && mkdir -p /data && chown node:node /data
COPY --from=build /app/dist ./dist
COPY --from=build /app/build ./build
COPY --from=build /app/FotosSilvia ./FotosSilvia
USER node
EXPOSE 3000
CMD ["node", "--disable-warning=ExperimentalWarning", "build/server.mjs"]
