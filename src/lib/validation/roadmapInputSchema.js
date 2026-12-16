import { z } from "zod";

export const roadmapInputSchema = z
  .object({
    goal: z
      .string()
      .trim()
      .min(1, "Goal is required.")
      .max(200, "Goal must not exceed 200 characters."),

    currentSituation: z
      .string()
      .trim()
      .min(1, "Current situation is required.")
      .max(500, "Current situation must not exceed 500 characters."),

    experience: z.enum([
      "I’m completely new to this",
      "I’ve started learning or exploring",
      "I’m actively working towards this",
      "I already have experience",
    ]),

    desiredOutcome: z
      .string()
      .trim()
      .min(1, "Desired outcome is required.")
      .max(500, "Desired outcome must not exceed 500 characters."),

    timeAvailable: z.enum([
      "Less than 30 minutes a day",
      "30–60 minutes a day",
      "1–2 hours a day",
      "2–4 hours a day",
      "4+ hours a day",
    ]),

    timeline: z.enum([
      "Less than 1 month",
      "1–3 months",
      "3–6 months",
      "6–12 months",
      "I'm flexible",
    ]),

    additionalContext: z
      .string()
      .trim()
      .max(2000, "Additional context must not exceed 2000 characters.")
      .optional(),
  })
  .strict();
