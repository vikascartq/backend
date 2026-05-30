import { Router } from "express";
import {
    getTrendsList,
    getTrendDetails,
    addTrend,
    editTrend,
    deleteTrend,
} from "../controllers/trend.controller.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createTrendSchema, updateTrendSchema } from "../schemas/trend.schema.js";

const router = Router();

// Public routes
router.get("/list", getTrendsList);
router.get("/:id", getTrendDetails);

// Protected routes (authenticated users only)
router.post("/", authMiddleware, validate(createTrendSchema), addTrend);
router.patch("/:id", authMiddleware, validate(updateTrendSchema), editTrend);
router.delete("/:id", authMiddleware, deleteTrend);

export default router;