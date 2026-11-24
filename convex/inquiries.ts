import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Lead capture & project inquiry mutations for Syvon AI.
 */
export const submitInquiry = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    businessName: v.string(),
    projectType: v.string(),
    needsAI: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("inquiries", {
      ...args,
      status: "pending",
      createdAt: Date.now(),
    });
  },
});

export const getInquiries = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("inquiries")
      .withIndex("by_created_at")
      .order("desc")
      .collect();
  },
});
