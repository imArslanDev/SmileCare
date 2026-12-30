# Stage 1: Build React application
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies inside container
RUN npm install --no-audit --no-fund

# Copy frontend source code
COPY . .

# API base URL (Nginx will proxy /api to backend)
ARG VITE_API_URL=/api
ENV VITE_API_URL=${VITE_API_URL}

# Build production frontend
RUN npm run build


# Stage 2: Serve frontend with Nginx
FROM nginx:alpine AS production

# Replace default Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled React application
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]