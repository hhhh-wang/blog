#!/usr/bin/env bash
set -uo pipefail

APP_DIR="/model/1panel/apps/openresty/openresty"
BASE_DIR="/model/blog"
LETSENCRYPT_DIR="/model/letsencrypt"
SSL_DIR="$APP_DIR/conf/ssl"
COMPOSE_FILE="$APP_DIR/docker-compose.yml"
CERTBOT_IMAGE="certbot/certbot:latest"

test -f "$COMPOSE_FILE"
test -d "$BASE_DIR/build"
mkdir -p "$LETSENCRYPT_DIR" "$SSL_DIR"

docker pull "$CERTBOT_IMAGE"

CERTBOT_RC=0
if [ -f "$LETSENCRYPT_DIR/live/bianliangrensheng.cn/fullchain.pem" ]; then
  docker run --rm \
    -v "$LETSENCRYPT_DIR:/etc/letsencrypt" \
    -v "$BASE_DIR:/var/www/blog" \
    "$CERTBOT_IMAGE" renew \
    --webroot \
    -w /var/www/blog/build \
    --non-interactive \
    --verbose
  CERTBOT_RC=$?
else
  docker run --rm \
    -v "$LETSENCRYPT_DIR:/etc/letsencrypt" \
    -v "$BASE_DIR:/var/www/blog" \
    "$CERTBOT_IMAGE" certonly \
    --webroot \
    -w /var/www/blog/build \
    -d bianliangrensheng.cn \
    -d www.bianliangrensheng.cn \
    --email kun64855@gmail.com \
    --agree-tos \
    --no-eff-email \
    --non-interactive \
    --verbose
  CERTBOT_RC=$?
fi
echo "certbot_rc=$CERTBOT_RC"
if [ "$CERTBOT_RC" -ne 0 ]; then
  exit "$CERTBOT_RC"
fi

test -s "$LETSENCRYPT_DIR/live/bianliangrensheng.cn/fullchain.pem"
test -s "$LETSENCRYPT_DIR/live/bianliangrensheng.cn/privkey.pem"

openssl x509 \
  -in "$LETSENCRYPT_DIR/live/bianliangrensheng.cn/fullchain.pem" \
  -noout -subject -issuer -dates -ext subjectAltName

cp "$SSL_DIR/fullchain.pem" "$SSL_DIR/fullchain.pem.bak" 2>/dev/null || true
cp "$SSL_DIR/privkey.pem" "$SSL_DIR/privkey.pem.bak" 2>/dev/null || true
install -m 0644 "$LETSENCRYPT_DIR/live/bianliangrensheng.cn/fullchain.pem" "$SSL_DIR/fullchain.pem.new"
install -m 0600 "$LETSENCRYPT_DIR/live/bianliangrensheng.cn/privkey.pem" "$SSL_DIR/privkey.pem.new"
mv -f "$SSL_DIR/fullchain.pem.new" "$SSL_DIR/fullchain.pem"
mv -f "$SSL_DIR/privkey.pem.new" "$SSL_DIR/privkey.pem"

cd "$APP_DIR"
docker compose exec -T openresty openresty -t
docker compose exec -T openresty openresty -s reload
curl -ksS --max-time 30 -I --resolve bianliangrensheng.cn:443:127.0.0.1 https://bianliangrensheng.cn/ | sed -n '1p'
echo "Let's Encrypt 证书已安装并重新加载 OpenResty"
