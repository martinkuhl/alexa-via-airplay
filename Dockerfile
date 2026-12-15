# Shairport Sync 5.8.1 and NQPTP 1.2.9 are pinned together by digest: update both
# deliberately and test multi-instance AirPlay 2 again.
ARG SHAIRPORT_IMAGE=mikebrady/shairport-sync:5.8.2@sha256:f1529bbaada3cadfb4138200689f738b34be2a5ca8eb8493e1288a8c65b11b35
ARG NODE_BUILD_IMAGE=node:26-alpine@sha256:86e5f875d14818ce8131f24a3e8936c20694140045b8f03b645e60534852424e

FROM ${NODE_BUILD_IMAGE} AS build
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install -g corepack@0.37.0 && corepack enable
WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY patches patches
COPY web/package.json web/
RUN pnpm install --frozen-lockfile

COPY src src
COPY web web
RUN pnpm --filter @alexa-via-airplay/web build

RUN mkdir /prod && cp -r package.json pnpm-lock.yaml pnpm-workspace.yaml patches /prod/ \
 && mkdir /prod/web && cp web/package.json /prod/web/ \
 && cd /prod && pnpm install --prod --frozen-lockfile --filter alexa-via-airplay

FROM ${SHAIRPORT_IMAGE}

# musl prefers the base image's minimal FFmpeg in /usr/local/lib; Alpine's
# ffmpeg needs its own libraries, hence the wrapper.
RUN apk add --no-cache nodejs ffmpeg tini \
 && printf '#!/bin/sh\nLD_LIBRARY_PATH=/usr/lib exec /usr/bin/ffmpeg "$@"\n' > /usr/local/bin/ffmpeg-mp3 \
 && chmod +x /usr/local/bin/ffmpeg-mp3 \
 && node --version \
 && test "$(ffmpeg-mp3 -hide_banner -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t 1 -c:a libmp3lame -f mp3 - | wc -c)" -gt 1000

WORKDIR /app
COPY --from=build /prod/node_modules ./node_modules
COPY package.json ./
COPY src ./src
COPY --from=build /build/web/out ./web/out

ENV NODE_ENV=production \
    DATA_DIR=/data \
    FFMPEG_PATH=/usr/local/bin/ffmpeg-mp3
VOLUME /data

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
  CMD ["node", "--disable-warning=ExperimentalWarning", "src/healthcheck.ts"]

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "--disable-warning=ExperimentalWarning", "src/main.ts"]
