# FROM node:18
# WORKDIR /app
# COPY backend .
# RUN npm install
# CMD ["node", "server.js"]

FROM node:18

# Installer docker CLI
RUN apt-get update && apt-get install -y docker.io

# Donner accès au socket docker
RUN groupadd -g 999 docker || true
RUN usermod -aG docker root

WORKDIR /app
COPY . .
RUN npm install

CMD ["node", "server.js"]