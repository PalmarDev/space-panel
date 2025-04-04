import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function GET(req: NextRequest) {
  try {
    // Obtener y validar el token
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || !token.nodeToken || !token.role || !token.userId) {
      return NextResponse.json(
        { error: "Unauthorized: No token or user data provided" },
        { status: 401 }
      );
    }

    // Asegurarse de usar el mismo formato para el rol (por ejemplo, mayúsculas)
    const role = token.role.toUpperCase();
    const id = req.nextUrl.pathname.split("/").pop();

    console.log("ID del usuario:", id);
    console.log("Rol del usuario:", role);

    if (!id) {
      return NextResponse.json(
        { error: "Missing user ID in query parameters" },
        { status: 400 }
      );
    }

    // Construir las rutas según el rol
    const rolePaths: Record<string, string> = {
      PM: `${BACKEND_URL}/projects/members/${id}/null/null`,
      DS: `${BACKEND_URL}/projects/members/null/${id}/null`,
      QA: `${BACKEND_URL}/projects/members/null/null/${id}`,
    };

    if (!rolePaths[role]) {
      return NextResponse.json({ error: "Rol no válido" }, { status: 400 });
    }

    // Realizar la petición al backend con el token de autorización
    const response = await axios.get(rolePaths[role], {
      headers: { Authorization: `Bearer ${token.nodeToken}` },
    });

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error en GET /api/projects/team :", error);
    return NextResponse.json(
      { error: "Error al obtener los proyectos" },
      { status: 500 }
    );
  }
}
