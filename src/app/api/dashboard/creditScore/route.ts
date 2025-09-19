import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { mapToLoansData } from "@/models/workbook/mappers/loansMapper";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");
  try {
    const data = await apiFetch(`/customer/loans?user_code=${userCode}`, {
      revalidate: apiCacheTimeInSecondsNumber,
    });
    const parsed = mapToLoansData(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
