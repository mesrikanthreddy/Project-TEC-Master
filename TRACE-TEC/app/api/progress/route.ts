import { NextResponse } from "next/server";
import { getProgressSnapshot } from "@/lib/course/data";

export async function GET() {
  return NextResponse.json(await getProgressSnapshot(), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Server-side progress storage is disabled. Progress is saved in this browser only.",
      persisted: false,
    },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
