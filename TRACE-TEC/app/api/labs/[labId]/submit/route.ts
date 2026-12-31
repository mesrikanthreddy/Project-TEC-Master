import { NextResponse } from "next/server";
import type { LabAnswers } from "@/lib/types";
import { resolveLabForScoring } from "@/lib/course/data";
import { isLabPassed, scoreLabAnswers } from "@/lib/labs";

interface RouteContext {
  params: Promise<{ labId: string }>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request, { params }: RouteContext) {
  const { labId } = await params;
  const resolved = await resolveLabForScoring(labId);

  if (!resolved) return jsonError("Lab not found.", 404);

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonError("Content-Type must be application/json.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return jsonError("Submission is too large.", 413);
  }

  const bodyBytes = await request.arrayBuffer();
  if (bodyBytes.byteLength > 16_384) {
    return jsonError("Submission is too large.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(bodyBytes));
  } catch {
    return jsonError("Request body must be valid JSON.", 400);
  }

  if (!isRecord(body) || !isRecord(body.answers)) {
    return jsonError("Request body must contain an answers object.", 400);
  }

  const checkpointIds = new Set(
    resolved.steps
      .filter((step) => step.type === "checkpoint")
      .map((step) => step.id),
  );
  const entries = Object.entries(body.answers);
  if (entries.length > checkpointIds.size) {
    return jsonError("Submission contains unexpected answers.", 400);
  }

  const answers: LabAnswers = {};
  for (const [stepId, value] of entries) {
    if (!checkpointIds.has(stepId) || typeof value !== "string" || value.length > 500) {
      return jsonError("Submission contains an invalid answer.", 400);
    }
    answers[stepId] = value;
  }

  const result = scoreLabAnswers(resolved.steps, answers);

  return NextResponse.json(
    {
      submissionId: null,
      persisted: false,
      ...result,
      passed: isLabPassed(result.score),
      source: "catalog",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
