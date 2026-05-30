import { z } from "zod";

// Schema for content items within trends
const contentSchema = z.object({
    order: z.number().int().positive("Order must be a positive number"),
    heading: z.string().min(1, "Heading is required").max(200, "Heading cannot exceed 200 characters"),
    description: z.string().min(1, "Description is required").max(2000, "Description cannot exceed 2000 characters"),
    list: z.array(z.string().min(1, "List items cannot be empty")).optional(),
});

// Schema for creating a new trend
export const createTrendSchema = z.object({
    title: z.string().min(1, "Title is required").max(200, "Title cannot exceed 200 characters"),
    subHeading: z.string().min(1, "Sub-heading is required").max(300, "Sub-heading cannot exceed 300 characters"),
    description: z.string().min(1, "Description is required").max(2000, "Description cannot exceed 2000 characters"),
    content: z.array(contentSchema).min(1, "At least one content item is required"),
});

// Schema for updating a trend
export const updateTrendSchema = z.object({
    title: z.string().min(1, "Title is required").max(200, "Title cannot exceed 200 characters").optional(),
    subHeading: z.string().min(1, "Sub-heading is required").max(300, "Sub-heading cannot exceed 300 characters").optional(),
    description: z.string().min(1, "Description is required").max(2000, "Description cannot exceed 2000 characters").optional(),
    content: z.array(contentSchema).optional(),
}).refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
});

// Schema for pagination query
export const paginationSchema = z.object({
    page: z.number().int().positive("Page must be a positive number").optional().default(1),
    limit: z.number().int().positive("Limit must be a positive number").max(100, "Limit cannot exceed 100").optional().default(10),
});

export type CreateTrendInput = z.infer<typeof createTrendSchema>;
export type UpdateTrendInput = z.infer<typeof updateTrendSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;