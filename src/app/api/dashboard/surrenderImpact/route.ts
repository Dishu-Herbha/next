import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const customerCode = searchParams.get("customer_code");
  try {
    const data = await apiFetch(
      `/workbook/surrender-impact?customer_code=${customerCode}`,
      {
        revalidate: apiCacheTimeInSecondsNumber,
      }
    );
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
