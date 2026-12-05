import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import type { Job } from "./types";
import { repoRoot } from "./catalogue";
const jobs = new Map<string, Job>();
let active = false;
const queue: Array<() => void> = [];
function next() {
  if (active) return;
  const task = queue.shift();
  if (task) {
    active = true;
    task();
  }
}
export function getJob(id: string) {
  return jobs.get(id);
}
export function startJob(action: Job["action"], offerId?: string) {
  const job: Job = {
    id: randomUUID(),
    action,
    offerId,
    status: "running",
    startedAt: new Date().toISOString(),
  };
  jobs.set(job.id, job);
  const args = [action, ...(offerId ? [`OFFER_ID=${offerId}`] : [])];
  queue.push(() => {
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
    child.on("error", (error) => {
      job.status = "error";
      job.message = error.message;
      job.finishedAt = new Date().toISOString();
      active = false;
      next();
    });
    child.on("close", (code) => {
      job.status = code === 0 ? "success" : "error";
      job.message =
        code === 0 ? "Terminé" : output.trim().slice(-800) || `Échec (${code})`;
      job.finishedAt = new Date().toISOString();
      active = false;
      next();
    });
  });
  next();
  return job;
}
