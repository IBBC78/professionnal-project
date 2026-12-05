import { createServer } from "node:http";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { randomUUID, timingSafeEqual } from "node:crypto";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const token = process.env.WORKER_TOKEN;
if (!token) throw new Error("WORKER_TOKEN is required");
const jobDir = path.join(root, "candidatures", "jobs");
async function saveJob(job) {
  await mkdir(jobDir, { recursive: true });
  const target = path.join(jobDir, `${job.id}.json`);
  const temporary = `${target}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(job));
  await rename(temporary, target);
}
async function getJob(id) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return undefined;
  try {
    return JSON.parse(await readFile(path.join(jobDir, `${id}.json`), "utf8"));
  } catch {
    return undefined;
  }
}
let active = false;
const queue = [];
const json = (response, status, value) => {
  response.writeHead(status, {
    "content-type": "application/json",
    "cache-control": "no-store",
  });
  response.end(JSON.stringify(value));
};
function authorized(request) {
  const value = request.headers.authorization?.replace(/^Bearer /, "") || "";
  const a = Buffer.from(value),
    b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}
async function offers() {
  return JSON.parse(
    await readFile(path.join(root, "offres/catalogue.json"), "utf8"),
  );
}
async function availability(id, locale) {
  const result = { cv: false, lettre: false };
  for (const kind of ["cv", "lettre"])
    try {
      await stat(
        path.join(root, "candidatures/offres", id, locale, `${kind}.pdf`),
      );
      result[kind] = true;
    } catch {}
  return result;
}
function next() {
  if (active || !queue.length) return;
  active = true;
  const job = queue.shift();
  const args = [
    job.action,
    ...(job.offerId ? [`OFFER_ID=${job.offerId}`] : []),
    `GENERATOR=${job.mode || "template"}`,
    `LOCALE=${job.locale || "fr"}`,
  ];
  const child = spawn("make", args, {
    cwd: root,
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let output = "";
  for (const stream of [child.stdout, child.stderr])
    stream.on("data", (chunk) => {
      output = (output + chunk.toString()).slice(-4000);
    });
  let finished = false;
  async function finish(code, error) {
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
      await saveJob(job);
    } finally {
      active = false;
      next();
    }
  }
  child.on("error", (error) => void finish(null, error));
  child.on("close", (code) => void finish(code));
}
createServer(async (request, response) => {
  try {
    if (!authorized(request))
      return json(response, 401, { error: "Accès refusé." });
    const url = new URL(request.url, "http://localhost");
    const parts = url.pathname.split("/").filter(Boolean);
    const locale = url.searchParams.get("locale") || "fr";
    if (!["fr", "en"].includes(locale))
      return json(response, 400, { error: "Langue invalide." });
    if (request.method === "GET" && url.pathname === "/offers")
      return json(response, 200, await offers());
    if (
      request.method === "GET" &&
      parts[0] === "availability" &&
      /^[a-f0-9]{12}$/.test(parts[1] || "")
    )
      return json(response, 200, await availability(parts[1], locale));
    if (request.method === "GET" && parts[0] === "jobs") {
      const job = await getJob(parts[1]);
      return json(
        response,
        job ? 200 : 404,
        job || { error: "Tâche introuvable." },
      );
    }
    if (
      request.method === "GET" &&
      parts[0] === "documents" &&
      /^[a-f0-9]{12}$/.test(parts[1] || "") &&
      ["cv", "lettre"].includes(parts[2])
    ) {
      if (!(await offers()).some((offer) => offer.id === parts[1]))
        return json(response, 404, { error: "Offre introuvable." });
      try {
        const file = await readFile(
          path.join(
            root,
            "candidatures/offres",
            parts[1],
            locale,
            `${parts[2]}.pdf`,
          ),
        );
        response.writeHead(200, {
          "content-type": "application/pdf",
          "cache-control": "private, no-store",
        });
        return response.end(file);
      } catch {
        return json(response, 404, { error: "Document introuvable." });
      }
    }
    if (request.method === "POST" && url.pathname === "/jobs") {
      let body = "";
      for await (const chunk of request) {
        body += chunk;
        if (body.length > 10000)
          return json(response, 413, { error: "Requête trop grande." });
      }
      const data = JSON.parse(body),
        action = data.action,
        offerId = data.offerId,
        mode = data.mode || "template",
        jobLocale = data.locale || "fr";
      if (
        !["rechercher", "cv", "lettre", "pdf"].includes(action) ||
        !["template", "codex"].includes(mode) ||
        !["fr", "en"].includes(jobLocale) ||
        (action === "rechercher" && offerId) ||
        (action !== "rechercher" &&
          (!/^[a-f0-9]{12}$/.test(offerId || "") ||
            !(await offers()).some((offer) => offer.id === offerId)))
      )
        return json(response, 400, { error: "Action invalide." });
      const job = {
        id: randomUUID(),
        action,
        offerId,
        mode,
        locale: jobLocale,
        status: "running",
        startedAt: new Date().toISOString(),
      };
      await saveJob(job);
      queue.push(job);
      next();
      return json(response, 202, job);
    }
    return json(response, 404, { error: "Route introuvable." });
  } catch (error) {
    return json(response, 500, {
      error: error instanceof Error ? error.message : "Erreur interne.",
    });
  }
}).listen(Number(process.env.PORT || 3001), () =>
  console.log(`Worker listening on ${process.env.PORT || 3001}`),
);
