# ---- Stage 1: Build ----
# We use a Node image to build the React app into static files
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# This creates the /app/dist folder with static HTML/JS/CSS
RUN npm run build

# ---- Stage 2: Serve ----
# We use a tiny nginx image to serve the static files
# Final image has NO Node.js in it — much smaller (~25MB vs ~400MB)
FROM nginx:alpine

# Copy the built static files into nginx's web root
COPY --from=builder /app/dist /usr/share/nginx/html

# nginx config: serve index.html for all routes (needed for React Router)
RUN echo 'server { \
  listen 80; \
  location / { root /usr/share/nginx/html; try_files $uri /index.html; } \
  location /api/ { proxy_pass http://taskflow-backend-service:3000/api/; } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
