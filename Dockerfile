# 旅途札记 · 生产镜像
# 说明：server.js 需要同时访问 server/ 与 public/，因此构建上下文必须是项目根目录。
FROM node:20-alpine

WORKDIR /app

# 先装依赖，利用镜像层缓存
COPY server/package.json server/package-lock.json ./server/
RUN cd server && npm ci --omit=dev

# 再拷贝源码与静态资源
COPY server ./server
COPY public ./public

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# 健康检查：/api/ready 会实际探测数据库
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/ready || exit 1

CMD ["node", "server/server.js"]
