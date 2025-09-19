import { NextRequest, NextResponse } from "next/server";
import { defaultApiFetch } from "@/lib/api/client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");

  if (!userCode) {
    return NextResponse.json(
      { error: "user_code is required" },
      { status: 400 }
    );
  }

  try {
    // Using defaultApiFetch for regular dashboard APIs with Bearer auth
    const data = await defaultApiFetch(
      `/workbook/?user_code=${userCode}&page_no=4`,
      {
        revalidate: 300,
      }
    );

    // Return the data directly since it should already match our expected structure
    return NextResponse.json(data);
  } catch (err: any) {
    console.error("Financial Analysis API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
