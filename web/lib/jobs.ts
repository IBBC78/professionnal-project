import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Job } from "./types";
import type { Locale } from "./locale";
import { repoRoot } from "./catalogue";

const jobDir = path.join(repoRoot, "candidatures", "jobs");
type QueueState = { active: boolean; queue: Array<() => void> };
const shared = globalThis as typeof globalThis & {
  __candidaturesQueue?: QueueState;
};
const state = (shared.__candidaturesQueue ??= { active: false, queue: [] });

async function save(job: Job) {
  await mkdir(jobDir, { recursive: true });
  const target = path.join(jobDir, `${job.id}.json`);
  const temporary = `${target}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(job));
  await rename(temporary, target);
}

export async function getJob(id: string): Promise<Job | undefined> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return undefined;
  try {
    return JSON.parse(await readFile(path.join(jobDir, `${id}.json`), "utf8"));
  } catch {
    return undefined;
  }
}

function next() {
  if (state.active) return;
  const task = state.queue.shift();
  if (task) {
    state.active = true;
    task();
  }
}

export async function startJob(
  action: Job["action"],
  offerId?: string,
  mode: "template" | "codex" = "template",
  locale: Locale = "fr",
) {
  const job: Job = {
    id: randomUUID(),
    action,
    offerId,
    mode,
    locale,
    status: "running",
    startedAt: new Date().toISOString(),
  };
  await save(job);
  const args = [
    action,
    ...(offerId ? [`OFFER_ID=${offerId}`] : []),
    `GENERATOR=${mode}`,
    `LOCALE=${locale}`,
  ];
  state.queue.push(() => {
    const child = spawn("make", args, {
      cwd: repoRoot,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let output = "";
    for (const stream of [child.stdout, child.stderr])
      stream.on("data", (chunk: Buffer) => {
        output = (output + chunk.toString()).slice(-4000);
      });
    let finished = false;
    async function finish(code: number | null, error?: Error) {
      if (finished) return;
      finished = true;
      job.status = code === 0 ? "success" : "error";
      job.message =
        error?.message ||
        (code === 0
          ? output.split("\n").find((line) => line.startsWith("NOTE:")) ||
            "Terminé"
          : output.trim().slice(-800) || `Échec (${code})`);
      job.finishedAt = new Date().toISOString();
      try {
        await save(job);
      } finally {
        state.active = false;
        next();
      }
    }
    child.on("error", (error) => void finish(null, error));
    child.on("close", (code) => void finish(code));
  });
  next();
  return job;
}
