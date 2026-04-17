# Backend Dockerfile for White-Label Distribution
FROM node:20-alpine

# Use production environment
ENV NODE_ENV=production

WORKDIR /app

# Install native compilation tools for SQLite
RUN apk add --no-cache python3 make g++ 

COPY package*.json ./

# Install dependencies and build SQLite bindings
RUN npm ci

# Copy the rest of the backend files
COPY . .

EXPOSE 3001

CMD ["node", "server.js"]
