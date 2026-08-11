# Multistage Dockerfile for PortfolioMedalcode (Astro SSG + Nginx)

# Stage 1: Build stage
FROM node:22-alpine AS builder
WORKDIR /app

# Copy dependency manifests
COPY package.json package-lock.json ./

# Install dependencies deterministically
RUN npm ci

# Copy source code and configurations
COPY . .

# Run type check, linting, tests, and build static site
RUN npm run check
RUN npm run test
RUN npm run build

# Stage 2: Serve stage with Nginx
FROM nginx:alpine AS runner
WORKDIR /usr/share/nginx/html

# Remove default Nginx static assets
RUN rm -rf ./*

# Copy built static assets from builder stage
COPY --from=builder /app/dist .

# Copy custom Nginx configuration with security headers, SPA/SSG routing & compression
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html; \
    add_header X-Frame-Options "SAMEORIGIN" always; \
    add_header X-Content-Type-Options "nosniff" always; \
    add_header X-XSS-Protection "1; mode=block" always; \
    add_header Referrer-Policy "strict-origin-when-cross-origin" always; \
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always; \
    location / { \
        try_files $uri $uri/ $uri/index.html =404; \
    } \
    gzip on; \
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript; \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
