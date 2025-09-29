# ---- Build stage ----
    FROM node:20 AS builder
    WORKDIR /app
    COPY package*.json ./
    RUN npm install
    COPY . .
    RUN npm run build
    
    # ---- Serve stage ----
    FROM nginx:1.27-alpine
    WORKDIR /usr/share/nginx/html
    COPY --from=builder /app/dist ./
    
    # Copy custom nginx config
    COPY nginx.conf /etc/nginx/conf.d/default.conf
    
    EXPOSE 80
    