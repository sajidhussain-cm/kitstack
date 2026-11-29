import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  isValidSessionToken,
  isDefaultPasswordInUse,
} from "../../../../lib/admin-auth";

// Lets the admin shell confirm the session (middleware has normally
// already verified it before the page rendered).
export async function GET() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const authed = await isValidSessionToken(token);
  return NextResponse.json({
    authed,
    usingDefaultPassword: isDefaultPasswordInUse(),
  });
}
