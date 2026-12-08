# --- Stage 1: Build React Static Bundle ---
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_API_BASE_URL=http://localhost:5000/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

# --- Stage 2: Serve with Unprivileged NGINX ---
FROM nginxinc/nginx-unprivileged:alpine AS production
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Runs automatically as non-root user 'nginx' (UID 101) on port 8080
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]