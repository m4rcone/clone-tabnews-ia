import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import type { TestProject } from "vitest/node";

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

const STARTUP_TIMEOUT_MS = 30_000;

// Pede ao sistema uma porta livre para não colidir com um `npm run dev` aberto.
async function getFreePort(): Promise<number> {
  const server = createServer();
  server.listen(0);
  await once(server, "listening");
  const address = server.address();
  server.close();
  if (address === null || typeof address === "string") {
    throw new Error("Não foi possível obter uma porta livre");
  }
  return address.port;
}

async function waitForServer(url: string, child: ChildProcess) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`next start encerrou com código ${child.exitCode}`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error(`Servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms`);
}

export default async function setup(project: TestProject) {
  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;

  // Usa o build de produção gerado pelo `next build` no script `npm test`.
  const server = spawn(
    "node_modules/.bin/next",
    ["start", "--port", String(port)],
    {
      stdio: "inherit",
    },
  );

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    server.kill();
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return async function teardown() {
    if (server.exitCode !== null) return;
    const exited = once(server, "exit");
    server.kill();
    await exited;
  };
}
