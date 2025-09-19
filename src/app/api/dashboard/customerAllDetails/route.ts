import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/client";
import { customerAllDetailsApiResponseMapper } from "@/models/customer/mappers/customerAllDetailsMapper";
import { apiCacheTimeInSecondsNumber } from "@/lib/config.client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userCode = searchParams.get("user_code");
  const customerCode = searchParams.get("customer_code");
  try {
    const data = await apiFetch(
      `/customer/all-details?user_code=${userCode}&customer_code=${customerCode}`,
      { revalidate: apiCacheTimeInSecondsNumber }
    );

    const parsed = customerAllDetailsApiResponseMapper(data.data);
    return NextResponse.json(parsed);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
