# Base image
FROM node:20-alpine

# Create app dir
WORKDIR /usr/src/app

# Install deps
COPY package*.json ./
RUN npm install

# Copy project files
COPY . .

# Build shared libs & apps
RUN npm run build

# Default command (overwritten in docker-compose)
CMD ["npm", "run", "start:dev", "api-gateway"]
