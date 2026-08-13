import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BACKEND = (process.env.BACKEND_ORIGIN || "http://127.0.0.1:8009").trim().replace(/\/$/, "");

async function fetchBackend(target: string, init: RequestInit, attempts = 3): Promise<Response> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fetch(target, init);
    } catch (error) {
      lastError = error;
      if (i < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 2000 * (i + 1)));
      }
    }
  }
  throw lastError;
}

/** Forward Set-Cookie so sessions bind to the Vercel host, not the API host. */
function copySetCookies(upstream: Headers, out: Headers) {
  const rawList =
    typeof upstream.getSetCookie === "function"
      ? upstream.getSetCookie()
      : upstream.get("set-cookie")
        ? [upstream.get("set-cookie") as string]
        : [];

  for (const raw of rawList) {
    if (!raw) continue;
    const rewritten = raw
      .split(";")
      .map((part) => part.trim())
      .filter((part) => part && !/^domain=/i.test(part))
      .join("; ");
    out.append("set-cookie", rewritten);
  }
}

async function proxy(request: NextRequest, path: string[]) {
  if (path[0] === "llm-proxy") {
    return new Response("not found", { status: 404 });
  }
  const target = `${BACKEND}/api/${path.join("/")}${request.nextUrl.search}`;
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");
  headers.delete("content-length");
  const body =
    request.method === "GET" || request.method === "HEAD" ? undefined : await request.arrayBuffer();

  let upstream: Response;
  try {
    upstream = await fetchBackend(target, {
      method: request.method,
      headers,
      body,
      redirect: "manual",
      cache: "no-store",
    });
  } catch {
    return Response.json(
      { detail: `Backend unreachable at ${BACKEND}. Start the API or update BACKEND_ORIGIN.` },
      { status: 502 },
    );
  }

  const outHeaders = new Headers();
  const pass = ["content-type", "cache-control", "x-accel-buffering"];
  for (const key of pass) {
    const value = upstream.headers.get(key);
    if (value) outHeaders.set(key, value);
  }
  outHeaders.set("cache-control", "no-cache, no-transform");
  outHeaders.set("x-accel-buffering", "no");
  copySetCookies(upstream.headers, outHeaders);

  // Re-emit upstream bytes so SSE flushes chunk-by-chunk through Next.
  if (!upstream.body) {
    return new Response(null, { status: upstream.status, headers: outHeaders });
  }
  const reader = upstream.body.getReader();
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      controller.enqueue(value);
    },
    cancel() {
      void reader.cancel();
    },
  });

  return new Response(stream, { status: upstream.status, headers: outHeaders });
}

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, (await context.params).path);
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, (await context.params).path);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, (await context.params).path);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, (await context.params).path);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxy(request, (await context.params).path);
}
