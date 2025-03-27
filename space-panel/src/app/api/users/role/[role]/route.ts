import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import axios, { AxiosError } from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function GET(req: NextRequest) {
  try {
    const tokenData = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });
    const nodeToken = tokenData?.token;

    const role = req.nextUrl.pathname.split("/").pop();

    if (!role) {
      return NextResponse.json(
        { error: "Missing role in query parameters" },
        { status: 400 },
      );
    }

    const response = await axios.get(`${BACKEND_URL}/users/role/${role}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${nodeToken}`,
      },
    });

    return NextResponse.json(response.data);
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      return NextResponse.json(
        { error: error.response?.data || error.message },
        { status: error.response?.status || 500 },
      );
    } else if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
      return NextResponse.json({ error: "An unknown error occurred" }, { status: 500 });
    }
  }
}
