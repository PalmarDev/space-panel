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
    const nodeToken = tokenData?.nodeToken;

    // if (!nodeToken) {
    //   return NextResponse.json(
    //     { error: "Unauthorized: No token provided" },
    //     { status: 401 }
    //   );
    // }

    const projectId = req.nextUrl.pathname.split("/").pop(); // Extrae el ID del proyecto de la URL
    const { designerId } = await req.json(); // Obtiene el designerId del cuerpo

    console.log("Team to Modify, projecT:", projectId, "Designer:", designerId);

    if (!projectId || !designerId) {
      return NextResponse.json(
        { error: "Missing projectId or designerId" },
        { status: 400 }
      );
    }

    const response = await axios.patch(
      `${BACKEND_URL}/projects/team/${projectId}`,
      {
        team: {
          ds: designerId,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${nodeToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    return NextResponse.json(response.data);
  } catch (error: unknown) {
    const err = error as AxiosError;
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
