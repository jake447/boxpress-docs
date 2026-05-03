import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const file = path.join(process.cwd(), "public", "search-index.json");
  if (!fs.existsSync(file)) {
    return NextResponse.json([]);
  }
  const data = JSON.parse(fs.readFileSync(file, "utf-8"));
  return NextResponse.json(data);
}
