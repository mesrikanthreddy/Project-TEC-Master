import { NextResponse } from "next/server";
import { getAllModules } from "@/lib/course/data";

export async function GET() {
  const { modules } = await getAllModules();

  return NextResponse.json(
    { modules, count: modules.length, source: "catalog" },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" } },
  );
}
