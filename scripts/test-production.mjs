import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const nextCli = resolve("node_modules/next/dist/bin/next");
const vitestCli = resolve("node_modules/vitest/vitest.mjs");

function run(command, args, options = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, { stdio: "inherit", ...options });

    child.once("error", reject);
    child.once("close", (code, signal) => {
      if (code === 0) {
        resolvePromise();
        return;
      }

      reject(
        new Error(
          `${command} exited with ${signal ? `signal ${signal}` : `code ${code}`}.`,
        ),
      );
    });
  });
}

function findFreePort() {
  return new Promise((resolvePromise, reject) => {
    const server = createServer();

    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();

      if (!address || typeof address === "string") {
        server.close();
        reject(new Error("Could not determine a free local port."));
        return;
      }

      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolvePromise(address.port);
      });
    });
  });
}

async function waitForServer(server, url) {
  const deadline = Date.now() + 60_000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`Next.js server exited with code ${server.exitCode}.`);
    }

    try {
      await fetch(url, { signal: AbortSignal.timeout(2_000) });
      return;
    } catch {
      await delay(250);
    }
  }

  throw new Error("Next.js server did not become ready within 60 seconds.");
}

async function stopServer(server) {
  if (server.exitCode !== null || server.signalCode !== null) {
    return;
  }

  const exited = new Promise((resolvePromise) => {
    server.once("exit", resolvePromise);
  });

  server.kill("SIGTERM");

  const stopped = await Promise.race([
    exited.then(() => true),
    delay(5_000).then(() => false),
  ]);

  if (!stopped && server.exitCode === null) {
    server.kill("SIGKILL");
    await exited;
  }
}

let server;

try {
  await run(process.execPath, [nextCli, "build"]);

  const port = await findFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  server = spawn(
    process.execPath,
    [nextCli, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    { stdio: "inherit" },
  );

  await waitForServer(server, baseUrl);
  await run(process.execPath, [vitestCli, "run"], {
    env: { ...process.env, TEST_BASE_URL: baseUrl },
  });
} finally {
  if (server) {
    await stopServer(server);
  }
}
