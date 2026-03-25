# Start from the official Node.js 18 slim image (smaller size = faster pulls in K8s)
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first (Docker layer caching — if deps don't change, this layer is reused)
COPY package*.json ./

# Install only production dependencies
RUN npm install --omit=dev

# Copy the rest of the app code
COPY . .

# Expose the port our app runs on
EXPOSE 3000

# The command to start the app
CMD ["node", "server.js"]
