import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import axios, { AxiosError } from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const nodeToken = token?.token;

    // if (!nodeToken) {
    //   return NextResponse.json(
    //     { error: "Unauthorized: No token provided" },
    //     { status: 401 }
    //   );
    // }

    const projectId = req.nextUrl.pathname.split("/").pop();

    if (!projectId) {
      return NextResponse.json(
        { error: "Missing project ID in query parameters" },
        { status: 400 }
      );
    }

    const response = await axios.get(
      `${BACKEND_URL}/developments/project/${projectId}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nodeToken}`,
        },
        withCredentials: true,
      }
    );

    return NextResponse.json(response.data);
  } catch (error) {
    const axiosError = error as AxiosError;
    return NextResponse.json(
      {
        error: axiosError.response?.data || "An error occurred",
      },
      {
        status: axiosError.response?.status || 500,
        statusText: axiosError.message,
      }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const nodeToken = token?.token;

    // if (!nodeToken) {
    //   return NextResponse.json(
    //     { error: "Unauthorized: No token provided" },
    //     { status: 401 }
    //   );
    // }

    const projectId = req.nextUrl.pathname.split("/").pop();

    const updateInfo = await req.json();
    console.log("Update info:", updateInfo);

    if (!projectId) {
      return NextResponse.json(
        { error: "Missing project ID in query parameters" },
        { status: 400 }
      );
    } else if (!updateInfo) {
      return NextResponse.json(
        { error: "Missing update info in request body" },
        { status: 400 }
      );
    }

    const response = await axios.patch(
      `${BACKEND_URL}/developments/project/${projectId}`,
      updateInfo,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nodeToken}`,
        },
        withCredentials: true,
      }
    );

    return NextResponse.json(response.data);
  } catch (error) {
    const axiosError = error as AxiosError;
    return NextResponse.json(
      {
        error: axiosError.response?.data || "An error occurred",
      },
      {
        status: axiosError.response?.status || 500,
        statusText: axiosError.message,
      }
    );
  }
}
