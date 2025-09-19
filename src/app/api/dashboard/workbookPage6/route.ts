import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { mapToWorkbookPage6 } from "@/models/workbook/mappers/page6Mapper";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");
  try {
    const data = await apiFetch(`/workbook/?user_code=${userCode}&page_no=6`, {
      revalidate: apiCacheTimeInSecondsNumber,
    });
    const parsed = mapToWorkbookPage6(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
