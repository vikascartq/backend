import { Router } from "express";
import {
    getCaseStudyList,
    getCaseStudyDetails,
    addCaseStudy,
    editCaseStudy,
    deleteCaseStudy,
} from "../controllers/caseStudy.controller.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createCaseStudySchema, updateCaseStudySchema } from "../schemas/caseStudy.schema.js";

const router = Router();

router.get("/list", getCaseStudyList);
router.get("/:id", getCaseStudyDetails);
router.post("/", authMiddleware, validate(createCaseStudySchema), addCaseStudy);
router.patch("/:id", authMiddleware, validate(updateCaseStudySchema), editCaseStudy);
router.delete("/:id", authMiddleware, deleteCaseStudy);

export default router; 