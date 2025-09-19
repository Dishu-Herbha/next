import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { mapToWorkbookPage3 } from "@/models/workbook/mappers/page3Mapper";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");

  if (!userCode) {
    return NextResponse.json(
      { error: "user_code parameter is required" },
      { status: 400 }
    );
  }

  try {
    const data = await apiFetch(`/workbook/?user_code=${userCode}&page_no=3`, {
      revalidate: apiCacheTimeInSecondsNumber,
    });

    const parsed = mapToWorkbookPage3(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error("Error fetching workbook page 3:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch workbook page 3" },
      { status: 500 }
    );
  }
}
