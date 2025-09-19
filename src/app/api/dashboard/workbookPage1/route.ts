import { NextRequest, NextResponse } from "next/server";
import { defaultApiFetch } from "@/lib/api/client";
import { mapToWorkbookPage1 } from "@/models/workbook/mappers/page1Mapper";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");
  try {
    // Using defaultApiFetch for regular dashboard APIs with Bearer auth
    const data = await defaultApiFetch(
      `/workbook/?user_code=${userCode}&page_no=1`,
      {
        revalidate: apiCacheTimeInSecondsNumber,
      }
    );
    const parsed = mapToWorkbookPage1(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
