import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, source } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and Phone are required" }, { status: 400 });
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081/api";
    const backendRes = await fetch(`${apiUrl}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, source }),
    });

    if (!backendRes.ok) {
      const errorText = await backendRes.text();
      console.error("Backend leads error:", errorText);
      return NextResponse.json({ error: "Failed to create lead in backend" }, { status: backendRes.status });
    }

    const lead = await backendRes.json();
    return NextResponse.json(lead, { status: 201 });
  } catch (error) {
    console.error("Failed to proxy lead:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
