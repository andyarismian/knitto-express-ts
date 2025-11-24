# Dockerfile for Express TypeScript app
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Build TypeScript if needed
RUN npm run build || echo "No build script"

EXPOSE ${PORT}

# Use nodemon for hot reload in development (Windows fix)
CMD ["npx", "nodemon", "--legacy-watch", "--exec", "npx ts-node", "src/application/web.ts"]
