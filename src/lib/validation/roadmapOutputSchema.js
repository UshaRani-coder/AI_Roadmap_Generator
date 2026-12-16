import { z } from "zod";

const learningResourceSchema = z
  .object({
    title: z.string().trim().min(1),
    type: z.string().trim().min(1),
    description: z.string(),
    url: z.string(),
  })
  .strict();

const roadmapPhaseSchema = z
  .object({
    id: z.number().int().min(1).max(7),

    title: z.string().trim().min(1),

    durationWeeks: z.number().int().min(1),

    goal: z.string().trim().min(1),

    description: z.string().trim().min(1),

    focusAreas: z.array(z.string().trim().min(1)).min(1),

    actions: z.array(z.string().trim().min(1)).min(1),

    successIndicators: z.array(z.string().trim().min(1)).min(1).max(4),

    learningResources: z.array(learningResourceSchema).max(3),
  })
  .strict();


const commonFields = {
  message: z.string().trim().min(1),
  title: z.string(),
  description: z.string(),
  duration: z.string(),
  timePerDay: z.string(),
  experience: z.string(),
  phases: z.array(roadmapPhaseSchema).max(7),
};

const readyRoadmapSchema = z
  .object({
    status: z.literal("ready"),
    ...commonFields,
  })
  .strict()
  .superRefine((roadmap, ctx) => {
    if (roadmap.phases.length < 3 || roadmap.phases.length > 7) {
      ctx.addIssue({
        code: "custom",
        path: ["phases"],
        message: "A ready roadmap must contain 3–7 phases.",
      });
    }

    roadmap.phases.forEach((phase, index) => {
      if (phase.id !== index + 1) {
        ctx.addIssue({
          code: "custom",
          path: ["phases", index, "id"],
          message: "Phase IDs must be sequential, starting at 1.",
        });
      }
    });

    if (
      !roadmap.title.trim() ||
      !roadmap.description.trim() ||
      !roadmap.duration.trim() ||
      !roadmap.timePerDay.trim() ||
      !roadmap.experience.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ready roadmaps must contain meaningful root fields.",
      });
    }
  });

const clarificationRoadmapSchema = z
  .object({
    status: z.literal("needs_clarification"),
    ...commonFields,
  })
  .strict()
  .superRefine((roadmap, ctx) => {
    validateEmptyRoadmapFields(roadmap, ctx);
  });

const invalidInputRoadmapSchema = z
  .object({
    status: z.literal("invalid_input"),
    ...commonFields,
  })
  .strict()
  .superRefine((roadmap, ctx) => {
    validateEmptyRoadmapFields(roadmap, ctx);
  });

function validateEmptyRoadmapFields(roadmap, ctx) {
  const emptyFields = [
    "title",
    "description",
    "duration",
    "timePerDay",
    "experience",
  ];

  emptyFields.forEach((field) => {
    if (roadmap[field] !== "") {
      ctx.addIssue({
        code: "custom",
        path: [field],
        message: `${field} must be empty for this status.`,
      });
    }
  });

  if (roadmap.phases.length !== 0) {
    ctx.addIssue({
      code: "custom",
      path: ["phases"],
      message: "Phases must be empty for this status.",
    });
  }
}

export const roadmapOutputSchema = z.discriminatedUnion("status", [
  readyRoadmapSchema,
  clarificationRoadmapSchema,
  invalidInputRoadmapSchema,
]);
