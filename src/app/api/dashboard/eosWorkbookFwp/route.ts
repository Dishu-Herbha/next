import { NextRequest, NextResponse } from "next/server";

import { mapToEOSWorkbookFwp } from "@/models/taxation/mappers/eosFwpMapper";
import { apiFetch } from "@/lib/api/client";
import { apiCacheTimeInSecondsNumber, env } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const isForFwp = searchParams.get("is_for_fwp");
  const customerCode = searchParams.get("customer_code");

  try {
    const data = await apiFetch(
      `/eos/eos_workbook_fwp?customer_code=${customerCode}&is_for_fwp=${isForFwp}`,
      {
        baseUrl: env.taxationApiBase,
        revalidate: apiCacheTimeInSecondsNumber,
      }
    );
    if (data.status_code && data.status_code !== 200) {
      return NextResponse.json(
        { error: data.detail || "Unknown error" },
        { status: data.status_code }
      );
    }
    const parsed = mapToEOSWorkbookFwp(data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
