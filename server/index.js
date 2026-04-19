import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { calculateSolarEstimate, getCalculatorMeta } from "./lib/calculator.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const dataDir = path.resolve(__dirname, "data");
const distDir = path.resolve(projectRoot, "dist");

const siteConfigPath = path.resolve(dataDir, "site-config.json");
const projectsPath = path.resolve(dataDir, "projects.json");
const testimonialsPath = path.resolve(dataDir, "testimonials.json");
const blogPostsPath = path.resolve(dataDir, "blog-posts.json");
const inquiriesPath = path.resolve(dataDir, "inquiries.json");

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const corsHeaders = {
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Origin": "*",
};

const readJson = async (filePath, fallbackValue = null) => {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
};

const writeJson = async (filePath, value) => {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, "utf8");
};

const sendJson = (response, statusCode, body) => {
  response.writeHead(statusCode, {
    ...corsHeaders,
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(body));
};

const sendText = (response, statusCode, body) => {
  response.writeHead(statusCode, {
    ...corsHeaders,
    "Content-Type": "text/plain; charset=utf-8",
  });
  response.end(body);
};

const sendEmpty = (response, statusCode) => {
  response.writeHead(statusCode, corsHeaders);
  response.end();
};

const readRequestBody = async (request) => {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");

  try {
    return JSON.parse(rawBody);
  } catch {
    throw new Error("Request body must be valid JSON.");
  }
};

const parseProjectFilter = (rawType) => {
  const value = String(rawType ?? "").trim();

  if (!value || value.toLowerCase() === "all") {
    return null;
  }

  return value.toLowerCase();
};

const validateInquiry = (payload) => {
  const trimmedPayload = {
    city: String(payload.city ?? "").trim(),
    email: String(payload.email ?? "").trim(),
    message: String(payload.message ?? "").trim(),
    name: String(payload.name ?? "").trim(),
    phone: String(payload.phone ?? "").trim(),
  };

  if (!trimmedPayload.name || !trimmedPayload.phone || !trimmedPayload.email || !trimmedPayload.message) {
    throw new Error("Name, phone, email, and message are required.");
  }

  return trimmedPayload;
};

const serveStaticAsset = async (response, pathname) => {
  if (!existsSync(distDir)) {
    sendText(
      response,
      503,
      "Frontend build not found. Install dependencies and run the client build before starting the production server.",
    );
    return;
  }

  const normalizedPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const resolvedPath = path.resolve(distDir, normalizedPath);

  if (!resolvedPath.startsWith(distDir)) {
    sendText(response, 403, "Forbidden");
    return;
  }

  const shouldServeIndex = path.extname(normalizedPath) === "";
  const filePath = shouldServeIndex ? path.resolve(distDir, "index.html") : resolvedPath;

  try {
    const fileContents = await readFile(filePath);
    const extension = path.extname(filePath).toLowerCase() || ".html";

    response.writeHead(200, {
      "Content-Type": mimeTypes[extension] ?? "application/octet-stream",
    });
    response.end(fileContents);
  } catch {
    if (shouldServeIndex) {
      sendText(response, 404, "Unable to load the frontend application.");
      return;
    }

    sendText(response, 404, "Asset not found.");
  }
};

const handleApiRequest = async (request, response, url) => {
  if (request.method === "GET" && url.pathname === "/api/health") {
    sendJson(response, 200, {
      service: "sarva-solar-power-api",
      startedAt: new Date().toISOString(),
      status: "ok",
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/site-config") {
    sendJson(response, 200, await readJson(siteConfigPath, {}));
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/calculator/meta") {
    sendJson(response, 200, await getCalculatorMeta());
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/calculator/estimate") {
    const estimate = await calculateSolarEstimate({
      bill: url.searchParams.get("bill"),
      city: url.searchParams.get("city"),
    });

    sendJson(response, 200, estimate);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/projects") {
    const projectFilter = parseProjectFilter(url.searchParams.get("type"));
    const projects = await readJson(projectsPath, []);
    const filteredProjects = projectFilter
      ? projects.filter((project) => project.type.toLowerCase() === projectFilter)
      : projects;

    sendJson(response, 200, { items: filteredProjects });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/testimonials") {
    sendJson(response, 200, { items: await readJson(testimonialsPath, []) });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/blog-posts") {
    sendJson(response, 200, { items: await readJson(blogPostsPath, []) });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/inquiries") {
    sendJson(response, 200, { items: await readJson(inquiriesPath, []) });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/inquiries") {
    const payload = validateInquiry(await readRequestBody(request));
    const inquiries = await readJson(inquiriesPath, []);

    const inquiry = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      status: "new",
      ...payload,
    };

    inquiries.unshift(inquiry);
    await writeJson(inquiriesPath, inquiries);

    sendJson(response, 201, {
      inquiry,
      message: "Inquiry received successfully.",
    });
    return;
  }

  sendJson(response, 404, { message: "API route not found." });
};

await writeJson(inquiriesPath, await readJson(inquiriesPath, []));

const port = Number(process.env.PORT || 8787);

const server = http.createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url ?? "/", `http://${request.headers.host ?? `localhost:${port}`}`);

    if (request.method === "OPTIONS") {
      sendEmpty(response, 204);
      return;
    }

    if (requestUrl.pathname.startsWith("/api/")) {
      await handleApiRequest(request, response, requestUrl);
      return;
    }

    await serveStaticAsset(response, requestUrl.pathname);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    sendJson(response, 500, { message });
  }
});

server.listen(port, () => {
  console.log(`Sarva Solar full-stack server listening on http://localhost:${port}`);
});
