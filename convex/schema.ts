import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Convex database schema for Syvon AI (syvonai.com).
 */
export default defineSchema({
  inquiries: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    businessName: v.string(),
    projectType: v.string(),
    needsAI: v.string(),
    notes: v.optional(v.string()),
    status: v.string(), // "pending" | "reviewed" | "contacted"
    createdAt: v.number(),
  }).index("by_created_at", ["createdAt"]),

  automations: defineTable({
    title: v.string(),
    category: v.string(),
    description: v.string(),
    estimatedHoursSavedPerWeek: v.number(),
    complexity: v.string(),
    createdAt: v.number(),
  })
    .index("by_category", ["category"])
    .index("by_created_at", ["createdAt"]),

  case_studies: defineTable({
    title: v.string(),
    industry: v.string(),
    company: v.string(),
    metric: v.string(),
    metricLabel: v.string(),
    summary: v.string(),
    createdAt: v.number(),
  })
    .index("by_industry", ["industry"])
    .index("by_created_at", ["createdAt"]),
});
