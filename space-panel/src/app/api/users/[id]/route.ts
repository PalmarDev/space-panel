import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import axios, { AxiosError } from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// GET: Obtener cliente por ID
export async function GET(req: NextRequest) {
  try {
    console.log("GET: Obtener cliente por ID");
    const tokenData = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });
    const nodeToken = tokenData?.token;

    // Extraer ID correctamente desde la URL
    const id = req.nextUrl.pathname.split("/").pop();
    console.log("ID:", id);

    if (!id) {
      return NextResponse.json(
        { error: "ID no proporcionado" },
        { status: 400 }
      );
    }

    const response = await axios.get(`${BACKEND_URL}/users/${id}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${nodeToken}`,
      },
    });
    console.log("Respuesta:", response.data);

    return NextResponse.json(response.data);
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      console.log(
        "Error al obtener cliente:",
        error.response?.data || error.message
      );
      return NextResponse.json(
        { error: error.response?.data || error.message },
        { status: error.response?.status || 500 }
      );
    } else if (error instanceof Error) {
      console.log("Error al obtener cliente:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
      console.log("Error desconocido al obtener cliente");
      return NextResponse.json(
        { error: "An unknown error occurred" },
        { status: 500 }
      );
    }
  }
}
