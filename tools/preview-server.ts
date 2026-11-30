/** Runs `astro preview` on a port for the duration of `work`, so tools can read the built site. */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const isServing = async (origin: string): Promise<boolean> => {
  try {
    return (await fetch(`${origin}/`)).ok;
  } catch {
    return false;
  }
};

const waitForServer = async (origin: string, attemptsLeft: number): Promise<void> => {
  if (await isServing(origin)) return;
  if (attemptsLeft === 0) throw new Error(`Preview server did not start on ${origin}`);
  await sleep(500);
  await waitForServer(origin, attemptsLeft - 1);
};

export const runWithPreviewServer = async (
  port: number,
  work: (origin: string) => Promise<void>,
): Promise<void> => {
  const origin = `http://localhost:${String(port)}`;
  const server = spawn(
    process.execPath,
    ["node_modules/astro/bin/astro.mjs", "preview", "--port", String(port)],
    { stdio: "ignore" },
  );
  try {
    await waitForServer(origin, 60);
    await work(origin);
  } finally {
    server.kill();
  }
};
