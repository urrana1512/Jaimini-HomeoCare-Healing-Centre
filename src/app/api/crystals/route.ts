import { NextResponse } from "next/server";
import { fetchSheetCrystals } from "@/lib/crystals-sheet";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await fetchSheetCrystals();
    return NextResponse.json(
      {
        success: true,
        total: items.length,
        items,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch crystals from Google Sheet:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to load crystal products from Google Sheet.",
        items: [],
      },
      { status: 502 }
    );
  }
}
