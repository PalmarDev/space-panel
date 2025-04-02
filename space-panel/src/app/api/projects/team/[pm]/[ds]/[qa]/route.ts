import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import axios from "axios";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

    if (!token || !token.nodeToken || !token.role || !token.userId) {
      return NextResponse.json(
        { error: "Unauthorized: No token or user data provided" },
        { status: 401 },
      );
    }

    const { nodeToken, role, userId } = token;

    const rolePaths: Record<string, string> = {
      pm: `${BACKEND_URL}/projects/team/${userId}/null/null`,
      ds: `${BACKEND_URL}/projects/team/null/${userId}/null`,
      qa: `${BACKEND_URL}/projects/team/null/null/${userId}`,
    };

    if (!rolePaths[role]) {
      return NextResponse.json({ error: "Rol no válido" }, { status: 400 });
    }

    const response = await axios.get(rolePaths[role], {
      headers: { Authorization: `Bearer ${nodeToken}` },
    });

    return NextResponse.json(response.data);
  } catch (error) {
    console.error("Error en GET /projects/team:", error);
    return NextResponse.json(
      { error: "Error al obtener los proyectos" },
      { status: 500 },
    );
  }
}
