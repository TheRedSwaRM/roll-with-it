FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

FROM deps AS lint
RUN npm run lint && npm run check

FROM deps AS builder
ARG BASE_PATH=""
ENV BASE_PATH=$BASE_PATH
RUN npm run build

FROM scratch AS export
COPY --from=builder /app/build /

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80