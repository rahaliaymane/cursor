# Use lightweight Nginx image
FROM nginx:alpine

# Copy all website files to Nginx's default directory
COPY . /usr/share/nginx/html

# Expose port 80 (HTTP)
EXPOSE 80