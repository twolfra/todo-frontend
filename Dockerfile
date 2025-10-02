# ---- Build Stage ----
    FROM node:20-alpine AS builder

    WORKDIR /app
    
    # Install dependencies
    COPY package*.json ./
    RUN npm install
    
    # Copy source and build
    COPY . .

    # 👇 pass API_URL at build time
    ARG VITE_API_URL
    ENV VITE_API_URL=$VITE_API_URL
    
    RUN npm run build
    
    # ---- Production Stage ----
    FROM nginx:alpine
    
    # Copy built files to nginx webroot
    COPY --from=builder /app/dist /usr/share/nginx/html

    # (Optional) if using React Router or SPA routes, uncomment:

    COPY nginx.conf /etc/nginx/conf.d/default.conf
    
    # Expose port 80
    EXPOSE 80
    
    CMD ["nginx", "-g", "daemon off;"]
    