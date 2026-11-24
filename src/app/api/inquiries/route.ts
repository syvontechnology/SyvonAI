import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, businessName, projectType, needsAI, notes } = body;

    if (!name || !email || !businessName) {
      return NextResponse.json(
        { error: "Name, email, and business name are required." },
        { status: 400 }
      );
    }

    // In local development / before Convex deployment is linked:
    console.log("[INQUIRY_RECEIVED]", {
      name,
      email,
      phone,
      businessName,
      projectType,
      needsAI,
      notes,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry captured successfully.",
    });
  } catch (error) {
    console.error("Inquiry API Error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
