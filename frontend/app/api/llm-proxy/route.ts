import { readFileSync } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

function groqKey(): string {
  if (process.env.GROQ_API_KEY?.trim()) return process.env.GROQ_API_KEY.trim();
  try {
    const raw = readFileSync(path.resolve(process.cwd(), "..", ".env"), "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.startsWith("GROQ_API_KEY=")) continue;
      return trimmed.slice("GROQ_API_KEY=".length).trim().replace(/^['"]|['"]$/g, "");
    }
  } catch {
    /* ignore */
  }
  return "";
}

export async function POST(request: NextRequest) {
  const host = request.headers.get("host") || "";
  if (!host.startsWith("127.0.0.1") && !host.startsWith("localhost")) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const key = groqKey();
  if (!key) {
    return NextResponse.json({ error: "missing groq key" }, { status: 503 });
  }
  const payload = await request.json();
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const text = await response.text();
  return new NextResponse(text, {
    status: response.status,
    headers: { "Content-Type": response.headers.get("content-type") || "application/json" },
  });
}
