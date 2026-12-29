# Development: Vite with hot reload. docker-compose.yml mounts src/ over the copy in the image.
FROM node:24-alpine AS dev
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host"]

FROM dev AS build
RUN npm run build

# Production: static files plus a proxy from /api to the API (API_URL, e.g. http://api:8080).
FROM nginx:1.29-alpine AS final
ENV API_URL=http://api:8080
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
