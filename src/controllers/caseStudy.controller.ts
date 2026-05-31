import type { Request, Response } from "express";
import CaseStudy from "../models/case-study.model.js";

interface AuthRequest extends Request {
    user?: {
        id: string;
    };
}

export const getCaseStudyList = async (req: Request, res: Response): Promise<void> => {
    try {
        const page = parseInt((req.query.page as string) || "1", 10);
        const limit = parseInt((req.query.limit as string) || "10", 10);

        if (Number.isNaN(page) || page < 1 || Number.isNaN(limit) || limit < 1) {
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
        const caseStudies = await CaseStudy.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .select("-__v -content");

        const totalCaseStudies = await CaseStudy.countDocuments();
        const totalPages = Math.ceil(totalCaseStudies / limit);

        res.status(200).json({
            success: true,
            message: "Case studies fetched successfully",
            data: {
                caseStudies,
                pagination: {
                    currentPage: page,
                    totalPages,
                    totalCaseStudies,
                    limit,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1,
                },
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch case studies",
            error: error instanceof Error ? error.message : error,
        });
    }
};

export const getCaseStudyDetails = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!id) {
            res.status(400).json({
                success: false,
                message: "Case study ID is required",
            });
            return;
        }

        const caseStudy = await CaseStudy.findById(id);

        if (!caseStudy) {
            res.status(404).json({
                success: false,
                message: "Case study not found",
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Case study fetched successfully",
            data: caseStudy,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch case study details",
            error: error instanceof Error ? error.message : error,
        });
    }
};

export const addCaseStudy = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user?.id) {
            res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        const { title, subHeading, challenge, description, content } = req.body;

        const newCaseStudy = await CaseStudy.create({
            title,
            subHeading,
            challenge,
            description,
            content,
        });

        res.status(201).json({
            success: true,
            message: "Case study created successfully",
            data: newCaseStudy,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create case study",
            error: error instanceof Error ? error.message : error,
        });
    }
};

export const editCaseStudy = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!req.user?.id) {
            res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        if (!id) {
            res.status(400).json({
                success: false,
                message: "Case study ID is required",
            });
            return;
        }

        const updateFields = req.body;
        if (!updateFields || Object.keys(updateFields).length === 0) {
            res.status(400).json({
                success: false,
                message: "At least one field must be provided for update",
            });
            return;
        }

        const caseStudy = await CaseStudy.findById(id);
        if (!caseStudy) {
            res.status(404).json({
                success: false,
                message: "Case study not found",
            });
            return;
        }

        const updatedCaseStudy = await CaseStudy.findByIdAndUpdate(id, updateFields, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            message: "Case study updated successfully",
            data: updatedCaseStudy,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update case study",
            error: error instanceof Error ? error.message : error,
        });
    }
};

export const deleteCaseStudy = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!req.user?.id) {
            res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        if (!id) {
            res.status(400).json({
                success: false,
                message: "Case study ID is required",
            });
            return;
        }

        const caseStudy = await CaseStudy.findById(id);
        if (!caseStudy) {
            res.status(404).json({
                success: false,
                message: "Case study not found",
            });
            return;
        }

        await CaseStudy.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Case study deleted successfully",
            data: { id },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete case study",
            error: error instanceof Error ? error.message : error,
        });
    }
};
