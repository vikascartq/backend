import type { Request, Response } from "express";
import Trends from "../models/trends.model.js";

interface AuthRequest extends Request {
    user?: {
        id: string;
    };
}

// GET TRENDS LIST WITH PAGINATION
export const getTrendsList = async (req: Request, res: Response): Promise<void> => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;

        if (page < 1 || limit < 1) {
            res.status(400).json({
                success: false,
                message: "Page and limit must be positive numbers",
            });
            return;
        }

        if (limit > 100) {
            res.status(400).json({
                success: false,
                message: "Limit cannot exceed 100",
            });
            return;
        }

        const skip = (page - 1) * limit;

        const trends = await Trends.find()
            .sort({ createdAt: -1 , content: -1, __v: -1})
            .skip(skip)
            .limit(limit)
            .select("-__v -content");

        const totalTrends = await Trends.countDocuments();
        const totalPages = Math.ceil(totalTrends / limit);

        res.status(200).json({
            success: true,
            message: "Trends fetched successfully",
            data: {
                trends,
                pagination: {
                    currentPage: page,
                    totalPages,
                    totalTrends,
                    limit,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1,
                },
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch trends",
            error: error instanceof Error ? error.message : error,
        });
    }
};

// GET TREND DETAILS BY ID
export const getTrendDetails = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!id) {
            res.status(400).json({
                success: false,
                message: "Trend ID is required",
            });
            return;
        }

        const trend = await Trends.findById(id).select("-__v");

        if (!trend) {
            res.status(404).json({
                success: false,
                message: "Trend not found",
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Trend fetched successfully",
            data: trend,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch trend details",
            error: error instanceof Error ? error.message : error,
        });
    }
};

// ADD TREND (AUTHENTICATED)
export const addTrend = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { title, subHeading, description, content } = req.body;

        // Validate required fields
        if (!title || !subHeading || !description || !content) {
            res.status(400).json({
                success: false,
                message: "All fields (title, subHeading, description, content) are required",
            });
            return;
        }

        // Validate content array
        if (!Array.isArray(content) || content.length === 0) {
            res.status(400).json({
                success: false,
                message: "Content must be a non-empty array",
            });
            return;
        }

        // Check if user is authenticated
        if (!req.user || !req.user.id) {
            res.status(401).json({
                success: false,
                message: "User authentication failed",
            });
            return;
        }

        const newTrend = await Trends.create({
            title,
            subHeading,
            description,
            content,
        });

        res.status(201).json({
            success: true,
            message: "Trend created successfully",
            data: newTrend,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create trend",
            error: error instanceof Error ? error.message : error,
        });
    }
};

// EDIT TREND (AUTHENTICATED)
export const editTrend = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { title, subHeading, description, content } = req.body;

        if (!id) {
            res.status(400).json({
                success: false,
                message: "Trend ID is required",
            });
            return;
        }

        // Check if at least one field is provided for update
        if (!title && !subHeading && !description && !content) {
            res.status(400).json({
                success: false,
                message: "At least one field must be provided for update",
            });
            return;
        }

        // Check if user is authenticated
        if (!req.user || !req.user.id) {
            res.status(401).json({
                success: false,
                message: "User authentication failed",
            });
            return;
        }

        // Verify trend exists
        const existingTrend = await Trends.findById(id);
        if (!existingTrend) {
            res.status(404).json({
                success: false,
                message: "Trend not found",
            });
            return;
        }

        // Prepare update object
        const updateData: any = {};
        if (title) updateData.title = title;
        if (subHeading) updateData.subHeading = subHeading;
        if (description) updateData.description = description;
        if (content) updateData.content = content;

        const updatedTrend = await Trends.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            message: "Trend updated successfully",
            data: updatedTrend,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update trend",
            error: error instanceof Error ? error.message : error,
        });
    }
};

// DELETE TREND (AUTHENTICATED)
export const deleteTrend = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!id) {
            res.status(400).json({
                success: false,
                message: "Trend ID is required",
            });
            return;
        }

        // Check if user is authenticated
        if (!req.user || !req.user.id) {
            res.status(401).json({
                success: false,
                message: "User authentication failed",
            });
            return;
        }

        // Verify trend exists
        const trend = await Trends.findById(id);
        if (!trend) {
            res.status(404).json({
                success: false,
                message: "Trend not found",
            });
            return;
        }

        await Trends.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Trend deleted successfully",
            data: { id },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete trend",
            error: error instanceof Error ? error.message : error,
        });
    }
};
