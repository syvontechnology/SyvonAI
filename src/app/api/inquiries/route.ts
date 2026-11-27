import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/../convex/_generated/api";
import { Resend } from "resend";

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

    // 1. Store in Convex Reactive Database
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

    // 2. Dispatch Instant Email Notification via Resend (if configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail =
      process.env.NOTIFICATION_EMAIL || "kurkuteswami2003@gmail.com";

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const fromAddress =
          process.env.RESEND_FROM_EMAIL || "Syvon AI Leads <onboarding@resend.dev>";

        await resend.emails.send({
          from: fromAddress,
          to: [notificationEmail],
          replyTo: String(email).trim(),
          subject: `🔔 New Scope Inquiry: ${name} (${businessName})`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0f17; color: #f8fafc; padding: 32px 20px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(255,255,255,0.1);">
              <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px; margin-bottom: 24px;">
                <span style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #818cf8; font-family: monospace;">Syvon AI · New Client Inquiry</span>
                <h2 style="font-size: 20px; font-weight: 700; margin: 8px 0 0; color: #ffffff;">${name} from ${businessName}</h2>
              </div>

              <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px;">
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; width: 140px; font-weight: 600;">Client Name:</td>
                  <td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">Business Name:</td>
                  <td style="padding: 8px 0; color: #ffffff;">${businessName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">Email:</td>
                  <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #38bdf8; text-decoration: none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">Phone:</td>
                  <td style="padding: 8px 0; color: #ffffff;">${phone || "Not provided"}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">Project Type:</td>
                  <td style="padding: 8px 0; color: #34d399; font-weight: 600;">${projectType}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; font-weight: 600;">AI Preference:</td>
                  <td style="padding: 8px 0; color: #e2e8f0;">${needsAI}</td>
                </tr>
              </table>

              ${
                notes
                  ? `
                <div style="background-color: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; margin-bottom: 24px;">
                  <span style="display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #94a3b8; margin-bottom: 6px; font-weight: 600;">Project Details / Scope:</span>
                  <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #e2e8f0; white-space: pre-wrap;">${notes}</p>
                </div>
              `
                  : ""
              }

              <div style="text-align: center; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.08);">
                <a href="mailto:${email}?subject=Re:%20Syvon%20AI%20Project%20Scope%20-%20${encodeURIComponent(businessName)}" 
                   style="display: inline-block; background-color: #ffffff; color: #000000; font-weight: 600; font-size: 13px; padding: 10px 20px; border-radius: 6px; text-decoration: none;">
                  Reply to ${name} &rarr;
                </a>
              </div>

              <p style="margin-top: 24px; font-size: 10px; color: #64748b; text-align: center;">
                Saved automatically to Convex DB (inquiries table) · Syvon Technologies Pvt Ltd
              </p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error("[RESEND_EMAIL_ERROR] Failed to send email alert:", emailErr);
        // Do not throw: database write succeeded, so return success to user
      }
    } else {
      console.log(
        "[RESEND_NOT_CONFIGURED] RESEND_API_KEY missing. Skipped email notification."
      );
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
