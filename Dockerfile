FROM mcr.microsoft.com/playwright:v1.65.0-noble

ENV CI=1
ENV NEXT_TELEMETRY_DISABLED=1

WORKDIR /app

RUN npm install --global pnpm@12.3.4

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

CMD ["pnpm", "test:e2e"]
