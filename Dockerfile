FROM node:22-slim
ARG CASE
ARG VERSION
WORKDIR /app
COPY cases/$CASE/versions/$VERSION/ ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY cases/$CASE/app/ ./
COPY cases/$CASE/verbier.json ./
COPY cases/$CASE/verbier/recording.json ./verbier/recording.json
RUN mkdir /data && chown node:node /data
USER node
EXPOSE 3000
CMD ["sh", "-c", "exec node server.*js"]
