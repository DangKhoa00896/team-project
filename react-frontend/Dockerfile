FROM node:26-alpine

WORKDIR /app

# [SỬA] Giống node-app
COPY Dockerfile package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; \
    elif [ -f package.json ]; then npm install; fi

COPY . .

EXPOSE 5173

# --host 0.0.0.0 bắt buộc để truy cập được từ host
CMD ["sh", "-c", "if [ -f package.json ]; then npm run dev -- --host 0.0.0.0; else echo 'Chua co source React -> docker compose exec react-frontend sh'; sleep infinity; fi"]
