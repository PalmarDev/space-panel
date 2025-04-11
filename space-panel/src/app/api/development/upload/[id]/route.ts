import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import axios, { AxiosError } from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function PATCH(req: NextRequest) {
  console.log("1 - /development/upload/[id]/route.ts");
  try {
    const tokenData = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!tokenData || !tokenData.nodeToken) {
      return NextResponse.json(
        { error: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    const id = req.nextUrl.pathname.split("/").pop();

    if (!id) {
      return NextResponse.json(
        { error: "Missing development ID in query parameters" },
        { status: 400 }
      );
    }

    const formData = await req.formData();

    const response = await axios.patch(
      `${BACKEND_URL}/development/upload/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${tokenData.nodeToken}`,
        },
        withCredentials: true,
      }
    );

    return NextResponse.json(response.data);
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return NextResponse.json(error.response.data, {
          status: error.response.status,
        });
      }
    }
    return NextResponse.json({ error: "An error occurred" }, { status: 500 });
  }
}
