FROM node:22-alpine

WORKDIR /app

# 開発サーバーのポート
EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]
