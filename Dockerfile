# Prévia de produção do Site07 (Torra Lenta): compila o build de produção e serve o dist/ estático.
# Uso: docker build -t torra-lenta-site07 . && docker run --rm -p 8088:80 torra-lenta-site07

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
