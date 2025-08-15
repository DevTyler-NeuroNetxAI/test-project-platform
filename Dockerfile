# Multi-stage Dockerfile for Test Project Platform

# Frontend build stage
FROM node:18-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Backend build stage  
FROM node:18-alpine AS backend-builder
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./
COPY shared/ ../shared/
RUN npm run build

# Production stage
FROM node:18-alpine AS production
WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Install production dependencies
COPY --from=backend-builder --chown=nextjs:nodejs /app/backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

# Copy backend build  
COPY --from=backend-builder --chown=nextjs:nodejs /app/backend/dist ./backend/dist

# Copy frontend build
COPY --from=frontend-builder --chown=nextjs:nodejs /app/frontend/dist ./frontend/dist

USER nextjs

EXPOSE 3001

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "backend/dist/server.js"]
