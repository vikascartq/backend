import { z } from "zod";

const caseStudyListItemSchema = z.object({
    icon: z.string().min(1, "Icon is required"),
    item: z.string().min(1, "Item is required"),
});

const caseStudyContentSchema = z.object({
    order: z.number().int().positive("Order must be a positive number"),
    title: z.string().min(1, "Title is required").max(200, "Title cannot exceed 200 characters"),
    description: z.string().min(1, "Description is required").max(2000, "Description cannot exceed 2000 characters"),
    list: z.array(caseStudyListItemSchema).optional(),
});

export const createCaseStudySchema = z.object({
    title: z.string().min(1, "Title is required").max(200, "Title cannot exceed 200 characters"),
    subHeading: z.string().min(1, "Sub-heading is required").max(300, "Sub-heading cannot exceed 300 characters"),
    challenge: z.string().min(1, "Challenge is required").max(2000, "Challenge cannot exceed 2000 characters"),
    description: z.string().min(1, "Description is required").max(2000, "Description cannot exceed 2000 characters"),
    content: z.array(caseStudyContentSchema).min(1, "At least one content item is required"),
});

export const updateCaseStudySchema = z.object({
    title: z.string().min(1, "Title is required").max(200, "Title cannot exceed 200 characters").optional(),
    subHeading: z.string().min(1, "Sub-heading is required").max(300, "Sub-heading cannot exceed 300 characters").optional(),
    challenge: z.string().min(1, "Challenge is required").max(2000, "Challenge cannot exceed 2000 characters").optional(),
    description: z.string().min(1, "Description is required").max(2000, "Description cannot exceed 2000 characters").optional(),
    content: z.array(caseStudyContentSchema).optional(),
}).refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
});

export type CreateCaseStudyInput = z.infer<typeof createCaseStudySchema>;
export type UpdateCaseStudyInput = z.infer<typeof updateCaseStudySchema>;
