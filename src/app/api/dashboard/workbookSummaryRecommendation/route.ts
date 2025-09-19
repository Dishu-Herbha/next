import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { mapToWorkbookSummaryRecommendation } from "@/models/workbook/mappers/summaryRecommendation";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const customerCode = searchParams.get("customer_code");
  try {
    const data = await apiFetch(
      `/workbook/summaryRecommendation?customer_code=${customerCode}`,
      {
        revalidate: apiCacheTimeInSecondsNumber,
      }
    );
    const parsed = mapToWorkbookSummaryRecommendation(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
