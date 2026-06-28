import { fetchTokenStats } from "@/lib/stats";
import { NextResponse } from "next/server";

export const revalidate = 60;

export async function GET() {
  try {
    const stats = await fetchTokenStats();
    return NextResponse.json(stats);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 },
    );
  }
}
