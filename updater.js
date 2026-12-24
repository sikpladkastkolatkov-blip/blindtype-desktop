// Проверка и установка обновлений без сторонних библиотек.
// В релизе `latest` лежит latest.json: {"version":"1.0.12","notes":"что нового"}.
const https = require("node:https");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const BASE = "https://github.com/sikpladkastkolatkov-blip/blindtype-desktop/releases/download/latest/";

// Запасной путь через Cloudflare Worker (GitHub в части регионов блокируется или очень медленный)
const PROXY_BASE = "https://small-dawn-81cfsneis-api.sikpladkastkolatkov.workers.dev/gh/";
const BASES = [PROXY_BASE, BASE];
async function firstOk(fn) {
  let err;
  for (const b of BASES) { try { return await fn(b); } catch (e) { err = e; } }
  throw err;
}

function request(url, onResponse, hops = 0) {
  return new Promise((resolve, reject) => {
    if (hops > 6) return reject(new Error("Слишком много перенаправлений"));
    const lib = url.startsWith("https:") ? https : http;
    const req = lib.get(url, {headers: {"User-Agent": "SNEIS-updater", "Cache-Control": "no-cache"}}, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
        res.resume();
        return resolve(request(new URL(res.headers.location, url).toString(), onResponse, hops + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error("Сервер ответил " + res.statusCode)); }
      onResponse(res, resolve, reject);
    });
    req.setTimeout(15000, () => req.destroy(new Error("Нет ответа от сервера")));
    req.on("error", reject);
  });
}

function isNewer(remote, local) {
  const a = String(remote).split(".").map(n => parseInt(n, 10) || 0), b = String(local).split(".").map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) > (b[i] || 0)) return true;
    if ((a[i] || 0) < (b[i] || 0)) return false;
  }
  return false;
}

async function fetchLatest(base = BASE) {
  const body = await request(base + "latest.json", (res, resolve, reject) => {
    let s = ""; res.setEncoding("utf8");
    res.on("data", (d) => { s += d; if (s.length > 100000) res.destroy(new Error("Слишком большой ответ")); });
    res.on("end", () => resolve(s)); res.on("error", reject);
  });
  const info = JSON.parse(body);
  if (!info || typeof info.version !== "string") throw new Error("Некорректный файл обновления");
  return {version: info.version, notes: typeof info.notes === "string" ? info.notes : ""};
}

async function checkForUpdate(current, base) {
  const info = base ? await fetchLatest(base) : await firstOk(fetchLatest);
  return {available: isNewer(info.version, current), version: info.version, notes: info.notes, current};
}

function assetName(platform, arch) {
  if (platform === "win32") return "Swift-Nimble-Exact-Input-System-Update.exe";
  if (platform === "darwin") return `Swift-Nimble-Exact-Input-System-mac-${arch === "arm64" ? "arm64" : "x64"}.dmg`;
  return null;
}

async function downloadAsset(name, dest, onProgress) {
  return firstOk((b) => download(b + name, dest, onProgress));
}

function download(url, dest, onProgress) {
  return request(url, (res, resolve, reject) => {
    const total = parseInt(res.headers["content-length"] || "0", 10);
    let got = 0, last = 0;
    const out = fs.createWriteStream(dest);
    res.on("data", (chunk) => {
      got += chunk.length;
      const now = Date.now();
      if (total && now - last > 150) { last = now; onProgress(Math.min(99, Math.round(got / total * 100))); }
    });
    res.pipe(out);
    out.on("finish", () => out.close(() => {
      if (total && got !== total) { fs.rm(dest, {force: true}, () => {}); return reject(new Error("Файл скачался не полностью")); }
      onProgress(100); resolve(dest);
    }));
    out.on("error", reject); res.on("error", reject);
  });
}

module.exports = {BASE, PROXY_BASE, downloadAsset, isNewer, fetchLatest, checkForUpdate, assetName, download};
