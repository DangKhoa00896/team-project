FROM node:26-alpine

WORKDIR /usr/src/app

# [SỬA] Thêm "Dockerfile" để COPY luôn có file khớp, kể cả khi chưa có package.json
COPY Dockerfile package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; \
    elif [ -f package.json ]; then npm install --no-audit --no-fund; fi

COPY . .

EXPOSE 3001

# [SỬA] Chưa có source thì chờ để Thành viên B exec vào khởi tạo
CMD ["sh", "-c", "if [ -f package.json ]; then npm run dev; else echo 'Chua co source Node -> docker compose exec node-app sh'; sleep infinity; fi"]
