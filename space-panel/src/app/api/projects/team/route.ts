import { NextRequest, NextResponse } from "next/server";
import axios, { AxiosError } from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function PATCH(req: NextRequest) {
  try {
    const tokenData = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });
    const nodeToken = tokenData?.token;

    if (!nodeToken) {
      return NextResponse.json(
        { error: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    const designerId = await req.json();

    const response = await axios.patch(
      `${BACKEND_URL}/projects/team/${designerId}`
    );

    return NextResponse.json(response.data);
  } catch (error: unknown) {
    const err = error as AxiosError;
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
