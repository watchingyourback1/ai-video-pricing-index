FROM node:22-alpine

WORKDIR /app

COPY data ./data
COPY mcp ./mcp
COPY LICENSE README.md server.json ./

USER node

ENTRYPOINT ["node", "/app/mcp/stdio-server.mjs"]
