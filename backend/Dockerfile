# Stage 1: Install production dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

# Copy package files only
COPY package*.json ./

# Install dependencies inside the container
RUN npm install --omit=dev --no-audit --no-fund \
    && npm cache clean --force


# Stage 2: Production runtime
FROM node:22-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

# Copy installed dependencies from stage 1
COPY --from=dependencies /app/node_modules ./node_modules

# Copy application files
COPY package*.json ./
COPY src ./src
COPY migrations ./migrations
COPY seed.js ./seed.js

# Run as non-root user
USER node

# Expose backend port
EXPOSE 5000

# Run database migrations and then start API
CMD ["sh", "-c", "npm run migrate && npm start"]