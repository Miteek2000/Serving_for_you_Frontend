#!/usr/bin/env bash
# Lo ejecuta GitHub Actions por SSH:  bash /opt/sfy/deploy.sh <tag-de-la-imagen> [usuario-docker-hub]
# Valida el Caddyfile nuevo, descarga la imagen, levanta web + caddy y, si no responden,
# vuelve a la versión anterior.
set -euo pipefail
cd /opt/sfy

NEW_TAG="${1:?Uso: deploy.sh <tag> [usuario-docker-hub]}"
HUB_USER="${2:-}"

set_env() {   # set_env CLAVE VALOR  -> actualiza o agrega la línea en .env
  touch .env
  if grep -q "^$1=" .env; then sed -i "s|^$1=.*|$1=$2|" .env; else echo "$1=$2" >> .env; fi
}
get_env() { grep -E "^$1=" .env | head -n1 | cut -d= -f2- || true; }

if [ -n "$HUB_USER" ]; then set_env DOCKERHUB_USER "$HUB_USER"; fi
PREV_TAG="$(get_env FRONTEND_TAG)"; PREV_TAG="${PREV_TAG:-latest}"
REPO="$(get_env DOCKERHUB_USER)/sfy-frontend"

# 1. Caddyfile: se valida antes de usarlo (un error dejaría el sitio sin HTTPS)
if [ -f Caddyfile.new ]; then
  docker run --rm --env-file .env -v "$PWD/Caddyfile.new:/tmp/Caddyfile:ro" caddy:2-alpine \
    caddy validate --config /tmp/Caddyfile --adapter caddyfile
  if ! cmp -s Caddyfile.new Caddyfile 2>/dev/null; then
    cp -f Caddyfile Caddyfile.prev 2>/dev/null || true
    mv -f Caddyfile.new Caddyfile
    CADDY_CHANGED=1
  else
    rm -f Caddyfile.new
  fi
fi

# 2. Imagen nueva
echo ">> Desplegando $REPO:$NEW_TAG (anterior: $PREV_TAG)"
set_env FRONTEND_TAG "$NEW_TAG"
docker compose pull web caddy
docker compose up -d --remove-orphans
if [ "${CADDY_CHANGED:-0}" = 1 ]; then docker compose restart caddy; fi

healthy() {
  docker compose exec -T web wget -qO- http://127.0.0.1:3000/ >/dev/null 2>&1 &&
    docker compose exec -T caddy wget -qO- http://127.0.0.1:8081/healthz >/dev/null 2>&1
}

for _ in $(seq 1 30); do
  if healthy; then
    echo ">> OK: front y Caddy responden"
    # Conserva solo la versión nueva, la anterior (por si hay que volver) y latest
    docker images --format '{{.Repository}}:{{.Tag}}' "$REPO" \
      | grep -v -e ":$NEW_TAG$" -e ":$PREV_TAG$" -e ":latest$" | xargs -r docker rmi || true
    docker image prune -f >/dev/null
    exit 0
  fi
  sleep 2
done

echo "!! El front no respondió. Volviendo a $PREV_TAG" >&2
docker compose logs --tail=40 web caddy >&2 || true
set_env FRONTEND_TAG "$PREV_TAG"
if [ "${CADDY_CHANGED:-0}" = 1 ] && [ -f Caddyfile.prev ]; then mv -f Caddyfile.prev Caddyfile; fi
docker compose up -d web || true
docker compose restart caddy || true
exit 1
