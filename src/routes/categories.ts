import { Router } from "express";
import {
  createCategoryHandler,
  getCategoryHandler,
} from "../controllers/categories";

const router = Router();

router.post("/", createCategoryHandler);
router.get("/:id/product", getCategoryHandler);

export default router;
