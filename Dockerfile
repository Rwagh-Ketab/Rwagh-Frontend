# 1. Base Image
FROM node:20-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package files and install dependencies
# این کار باعث میشه از کش داکر بهینه استفاده بشه
COPY package*.json ./
RUN npm install

# 4. Copy the rest of the application source code
COPY . .

# 5. Build the application
RUN npm run build

# 6. Expose the port the app runs on
EXPOSE 3000

# 7. Command to run the application
CMD [ "npm", "start" ]