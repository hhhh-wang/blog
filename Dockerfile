# syntax=docker/dockerfile:1.7

FROM node:20-bookworm-slim AS build

WORKDIR /app

RUN corepack enable \
  && corepack prepare pnpm@9.8.0 --activate

COPY package.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

COPY . .

ENV NODE_ENV=production
RUN pnpm build

# 压缩博客和项目封面，减少静态镜像体积与客户端加载时间。
RUN apt-get update \
  && apt-get install -y --no-install-recommends pngquant \
  && rm -rf /var/lib/apt/lists/* \
  && find /app/build/img/blog-covers /app/build/img/project-covers \
    -type f -name '*.png' -print0 \
    | xargs -0 -r pngquant --quality=85-95 --speed 1 --skip-if-larger --ext .png --force || true

FROM alpine:3.21

COPY --from=build /app/build /site
