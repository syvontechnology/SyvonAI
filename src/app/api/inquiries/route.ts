import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/../convex/_generated/api";

const getConvexClient = () => {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url) return null;
  return new ConvexHttpClient(url);
};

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

    const convex = getConvexClient();

    if (convex) {
      await convex.mutation(api.inquiries.submitInquiry, {
        name: String(name).trim(),
        email: String(email).trim(),
        phone: phone ? String(phone).trim() : undefined,
        businessName: String(businessName).trim(),
        projectType: String(projectType || "General Software Inquiry"),
        needsAI: String(needsAI || "With or Without AI"),
        notes: notes ? String(notes).trim() : undefined,
      });
    } else {
      console.warn("[CONVEX_URL_MISSING] Inquiry logged to console fallback:", {
        name,
        email,
        businessName,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry captured successfully.",
    });
  } catch (error: any) {
    console.error("Inquiry API Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process inquiry in Convex." },
      { status: 500 }
    );
  }
}
