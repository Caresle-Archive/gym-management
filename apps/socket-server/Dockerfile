# Dockerfile for socket-server service
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm@10.13.1

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile --prod

# Copy application files
COPY . .

# Set environment to production
ENV NODE_ENV=production

# Expose socket server port
EXPOSE 4000

# Run the socket server
CMD ["node", "index.js"]
