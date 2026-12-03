import { NextResponse } from "next/server";
import { fetchSheetCrystals } from "@/lib/crystals-sheet";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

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
    const message =
      error instanceof Error
        ? error.message
        : "Unable to load crystal products from Google Sheet.";
    console.error("Failed to fetch crystals from Google Sheet:", error);
    return NextResponse.json(
      {
        success: false,
        error: message,
        items: [],
      },
      { status: 502 }
    );
  }
}
