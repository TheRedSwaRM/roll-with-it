# Use specific base image with Alpine linux
# Alpine linux is lightweight
FROM node:22-alpine AS builder
WORKDIR /app

# Copy package manager config
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the source files
COPY . .

# Build the sveltekit app
RUN npm run build

# Remove any dev related dependencies and keep production-related stuff in
RUN npm prune --production

# Fresh alpine image for the app to run in
FROM node:22-alpine
WORKDIR /app

# Copy built files from builder image
COPY --from=builder /app/build build/
COPY --from=builder /app/node_modules node_modules/
COPY package.json .

# Expose port 3000 of Docker container for our browser or local to connect to
EXPOSE 3000

# Set environment variable of docker node to production
# I guess this is where the os.environ.get = "production" comes from?
ENV NODE_ENV=production

# Execute NodeJS to run the build/ folder...?
# And from here our up now runs...?
CMD [ "node", "build" ]