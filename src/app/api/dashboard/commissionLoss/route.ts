import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";
import { mapCommissionLoss } from "@/models/insurance/mappers/commisionLossMapper";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");
  try {
    const data = await apiFetch(
      `/workbook/commission-loss-projection?user_code=${userCode}`,
      {
        revalidate: apiCacheTimeInSecondsNumber,
      }
    );
    const parsed = mapCommissionLoss(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
