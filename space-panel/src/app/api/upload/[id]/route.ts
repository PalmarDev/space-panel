import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import axios, { AxiosError } from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function PATCH(req: NextRequest) {
  try {
    const tokenData = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });
  } catch (error: unknown) {
    const err = error as AxiosError;
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
